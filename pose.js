import { FilesetResolver, PoseLandmarker } from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14";

// Индексы точек MediaPipe Pose (33 точки).
const EXERCISE = {
  pushups: {
    angle: { left: [11, 13, 15], right: [12, 14, 16] }, // плечо → локоть → запястье
    body: [11, 12],                                     // корпус меряем по плечам
    bones: [[11, 13], [13, 15], [12, 14], [14, 16], [11, 12], [11, 23], [12, 24], [23, 24]],
  },
  squats: {
    angle: { left: [23, 25, 27], right: [24, 26, 28] }, // таз → колено → стопа
    body: [23, 24],                                     // корпус меряем по тазу
    bones: [[23, 25], [25, 27], [24, 26], [26, 28], [23, 24], [11, 23], [12, 24], [11, 12]],
  },
};

const DOWN_THRESHOLD = 110;
const UP_THRESHOLD = 140;
const MIN_CONFIDENCE = 0.2;
const SMOOTHING = 0.5;
/// Столько кадров прощаем потерю точек, не сбрасывая фазу повтора.
const GRACE_FRAMES = 15;
/// Анти-чит в долях длины предплечья/голени: корпус должен пройти вниз-вверх,
/// а опорные точки (ладони/стопы) — остаться на месте. Махи руками стоя не считаются.
const MIN_BODY_TRAVEL = 0.3;
const MAX_ANCHOR_DRIFT = 0.7;

const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);

function angleAt(vertex, a, b) {
  const v1 = { x: a.x - vertex.x, y: a.y - vertex.y };
  const v2 = { x: b.x - vertex.x, y: b.y - vertex.y };
  const lengths = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
  if (lengths === 0) return 180;
  const cosine = Math.max(-1, Math.min(1, (v1.x * v2.x + v1.y * v2.y) / lengths));
  return (Math.acos(cosine) * 180) / Math.PI;
}

/// Тот же конечный автомат, что в iOS RepCounter.swift: обе конечности обязательны,
/// гистерезис по среднему углу сгиба, никаких проверок ориентации корпуса.
export class RepCounter {
  constructor(exercise = "pushups") {
    this.exercise = exercise;
    this.cfg = EXERCISE[exercise];
    this.count = 0;
    this.wasDown = false;
    this.smoothed = null;
    this.lostFrames = 0;
    this.tracking = false;
    this.atDown = null;
  }

  visible(landmarks, side) {
    return this.cfg.angle[side].every((i) => landmarks[i] && (landmarks[i].visibility ?? 1) > MIN_CONFIDENCE);
  }

  process(landmarks, width, height) {
    const px = (i) => ({ x: landmarks[i].x * width, y: landmarks[i].y * height });
    const seen = (i) => landmarks[i] && (landmarks[i].visibility ?? 1) > MIN_CONFIDENCE;

    const sides = ["left", "right"].filter((side) => this.visible(landmarks, side));
    // Старт — строго обе конечности целиком; дальше хватает одной:
    // в глубине приседа MediaPipe прячет вторую ногу за бедром, и повтор пропадал.
    if (!(sides.length === 2 || (this.tracking && sides.length > 0))) {
      if (this.tracking && this.lostFrames < GRACE_FRAMES) {
        this.lostFrames++;
        return { status: this.wasDown ? "down" : "up", angle: this.smoothed, count: this.count };
      }
      this.tracking = false;
      this.wasDown = false;
      this.smoothed = null;
      this.atDown = null;
      const anything = landmarks.some((p) => (p.visibility ?? 1) > MIN_CONFIDENCE);
      return { status: anything ? "partial" : "noBody", angle: null, count: this.count };
    }

    this.tracking = true;
    this.lostFrames = 0;

    const bend = (side) => {
      const [a, vertex, b] = this.cfg.angle[side];
      return angleAt(px(vertex), px(a), px(b));
    };
    const raw = sides.reduce((sum, side) => sum + bend(side), 0) / sides.length;
    const angle = this.smoothed === null ? raw : this.smoothed + SMOOTHING * (raw - this.smoothed);
    this.smoothed = angle;

    if (angle < DOWN_THRESHOLD) {
      if (!this.wasDown) {
        this.wasDown = true;
        this.atDown = this.frameMarks(px, seen);
      }
    } else if (angle > UP_THRESHOLD && this.wasDown) {
      this.wasDown = false;
      if (this.isRealRep(px, seen)) this.count++;
    }

    return { status: this.wasDown ? "down" : "up", angle, count: this.count };
  }

  frameMarks(px, seen) {
    return {
      body: this.bodyMid(px, seen),
      left: seen(this.cfg.angle.left[2]) ? px(this.cfg.angle.left[2]) : null,
      right: seen(this.cfg.angle.right[2]) ? px(this.cfg.angle.right[2]) : null,
    };
  }

  /// Середина корпуса по видимым точкам (обе или хотя бы одна из пары).
  bodyMid(px, seen) {
    const pts = this.cfg.body.filter(seen).map(px);
    if (!pts.length) return null;
    return {
      x: pts.reduce((s, p) => s + p.x, 0) / pts.length,
      y: pts.reduce((s, p) => s + p.y, 0) / pts.length,
    };
  }

  isRealRep(px, seen) {
    if (!this.atDown?.body) return false;
    const bodyNow = this.bodyMid(px, seen);
    if (!bodyNow) return false;
    const limb = (side) => {
      const [, vertex, b] = this.cfg.angle[side];
      return seen(vertex) && seen(b) ? dist(px(vertex), px(b)) : null;
    };
    const lengths = ["left", "right"].map(limb).filter((l) => l !== null);
    if (!lengths.length) return false;
    const scale = lengths.reduce((a, b) => a + b, 0) / lengths.length;
    if (scale <= 0) return false;

    // Дрифт опор — по сторонам, видимым и в нижней точке, и сейчас;
    // если общих нет (нога терялась в глубине), остаётся проверка хода корпуса.
    const drifts = [];
    for (const side of ["left", "right"]) {
      const before = this.atDown[side];
      const index = this.cfg.angle[side][2];
      if (before && seen(index)) drifts.push(dist(px(index), before));
    }
    const bodyTravel = dist(bodyNow, this.atDown.body);
    const anchorDrift = drifts.length ? Math.max(...drifts) : 0;
    return bodyTravel >= MIN_BODY_TRAVEL * scale && anchorDrift <= MAX_ANCHOR_DRIFT * scale;
  }
}

let landmarkerPromise = null;

function loadLandmarker() {
  if (!landmarkerPromise) {
    landmarkerPromise = (async () => {
      const vision = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",
      );
      const options = (delegate) => ({
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task",
          delegate,
        },
        runningMode: "VIDEO",
        numPoses: 1,
      });
      try {
        return await PoseLandmarker.createFromOptions(vision, options("GPU"));
      } catch {
        return PoseLandmarker.createFromOptions(vision, options("CPU"));
      }
    })();
  }
  return landmarkerPromise;
}

/// Запускает камеру + распознавание. Комбо считает несколько упражнений параллельно:
/// onFrame получает массив результатов [{ exercise, status, angle, count }].
export async function startSession({ video, canvas, exercises, onFrame }) {
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false,
  });
  video.srcObject = stream;
  await video.play();

  const landmarker = await loadLandmarker();
  const counters = exercises.map((exercise) => new RepCounter(exercise));
  const ctx = canvas.getContext("2d");
  // Кости всех упражнений без дублей.
  const boneMap = new Map();
  for (const exercise of exercises) {
    for (const bone of EXERCISE[exercise].bones) boneMap.set(bone.join("-"), bone);
  }
  const bones = [...boneMap.values()];
  let running = true;
  let lastTime = -1;

  function loop() {
    if (!running) return;
    requestAnimationFrame(loop);
    if (video.readyState < 2 || video.currentTime === lastTime) return;
    lastTime = video.currentTime;

    const width = video.videoWidth;
    const height = video.videoHeight;
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = height;
    }

    const result = landmarker.detectForVideo(video, performance.now());
    const landmarks = result.landmarks?.[0] ?? [];
    const results = counters.map((counter) => ({
      exercise: counter.exercise,
      ...counter.process(landmarks, width, height),
    }));

    ctx.clearRect(0, 0, width, height);
    if (landmarks.length) {
      const tracking = results.some((r) => r.status === "up" || r.status === "down");
      drawSkeleton(ctx, landmarks, bones, width, height, tracking);
    }
    onFrame(results);
  }
  loop();

  return {
    stop() {
      running = false;
      stream.getTracks().forEach((track) => track.stop());
      video.srcObject = null;
    },
  };
}

function drawSkeleton(ctx, landmarks, bones, width, height, tracking) {
  ctx.strokeStyle = tracking ? "#ff5e1f" : "rgba(255,255,255,0.35)";
  ctx.fillStyle = ctx.strokeStyle;
  ctx.lineWidth = Math.max(3, width / 220);

  for (const [a, b] of bones) {
    const p = landmarks[a];
    const q = landmarks[b];
    if (!p || !q || (p.visibility ?? 1) < MIN_CONFIDENCE || (q.visibility ?? 1) < MIN_CONFIDENCE) continue;
    ctx.beginPath();
    ctx.moveTo(p.x * width, p.y * height);
    ctx.lineTo(q.x * width, q.y * height);
    ctx.stroke();
  }

  const points = new Set(bones.flat());
  for (const i of points) {
    const p = landmarks[i];
    if (!p || (p.visibility ?? 1) < MIN_CONFIDENCE) continue;
    ctx.beginPath();
    ctx.arc(p.x * width, p.y * height, ctx.lineWidth * 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
}
