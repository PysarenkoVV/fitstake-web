import { startSession } from "./pose.js";

// ============================ переводы ============================

const STR = {
  en: {
    appName: "FitStake",
    yours: "Yours", challengesTab: "Challenges", statsTab: "Stats", profileTab: "Profile",
    yourChallenges: "Your Challenges", allTimeReps: "All-time reps",
    activeChallenges: (n) => `Active challenges: ${n}`,
    doneTodayOf: (a, b) => `Done today: ${a}/${b}`,
    noChallenges: "You're not in any challenge yet. Join one and put some coins on the line.",
    challenges: "Challenges", create: "Create",
    createChallenge: "Create Challenge",
    startTodays: "Start today's workout",
    isPublic: "Public", isPrivate: "Private",
    dayOf: (a, b) => `Day ${a} of ${b}`,
    members: (n) => `Members: ${n}`,
    eliminated: (n) => `Eliminated: ${n}`,
    prizePool: "Prize pool", youdWin: "You'd win",
    challengeTotal: "Challenge total", today: "Today",
    extraReps: "Extra reps",
    doTodays: { pushups: "Do today's push-ups", squats: "Do today's squats" },
    doCombo: "Do today's combo",
    comboName: "Combo",
    leaderboard: "Leaderboard", more: (n) => `+${n} more`, you: "You",
    rules: "Rules",
    rulesEvery: "Every day:",
    rulesSets: "Reps can be split into any number of sets during the day.",
    rulesCamera: "Every rep is verified by the camera in real time.",
    rulesRuns: (n) => `The challenge runs ${n} days.`,
    rulesBuyIn: (s) => `Buy-in: ${s}. Drop out — it stays in the pot for the finishers.`,
    missRules: {
      never: "No missed days: skip one and you're out. The pot is split between everyone who finishes.",
      oneTotal: "You can miss 1 day during the whole challenge, more and you're out. The pot is split between everyone who finishes.",
      onePerTwoWeeks: "You can miss 1 day every 2 weeks, more and you're out. The pot is split between everyone who finishes.",
    },
    sharedNote: "Shared challenge. Until there's a server, everyone tracks their own progress locally.",
    joinFor: (s) => `Join for ${s}`,
    notEnough: "Not enough coins",
    socialDone: (a, b) => `${a} of ${b} already did it today`,
    yesterdayOut: (n) => `Yesterday ${n} dropped out`,
    balance: "Balance", testCurrency: "Test currency — no real money.",
    currency: "Currency",
    yourData: "Your data", measurements: "Measurements",
    photosSection: "Before / After photos",
    noPhotos: "Join a challenge with a BEFORE photo — it will appear here.",
    dailyActivity: "Daily activity", weeklyVolume: "Weekly volume",
    scheduleSection: "Schedule",
    startingBalance: "Starting balance", buyInTx: (t) => `Buy-in: ${t}`,
    resetProgress: "Reset all progress",
    resetConfirm: "Delete the profile and all progress?",
    share: "Share", linkCopied: "Link copied",
    exercises: { pushups: "Push-ups", squats: "Squats" },
    reps: "Reps", done: "Done", finish: "Finish",
    goalReached: "Goal reached!",
    pointCamera: "Point the camera at yourself",
    bothArms: "Both arms must be fully in frame",
    bothLegs: "Both legs must be fully in frame",
    wholeBody: "Your whole body must be in frame",
    loading: "Loading the model…",
    cameraDenied: "No camera access. Allow it in the browser settings and reload.",
    tagline: "Every rep is verified by the camera. Coins on the line. Miss too many days and you're out.",
    getStarted: "Get started", continue: "Continue", letsGo: "Let's go",
    yourName: "What's your name?", namePlaceholder: "Name",
    yourGender: "Your gender", male: "Male", female: "Female", other: "Other",
    yourAge: "Your age", yourHeight: "Your height", yourWeight: "Your weight",
    years: (n) => `${n} years`, cm: (n) => `${n} cm`, kg: (n) => `${n} kg`,
    yourLevel: "Your fitness level",
    levels: { beginner: "Beginner", regular: "Regular", athlete: "Athlete" },
    levelSubs: { beginner: "I barely train", regular: "A few times a week", athlete: "Almost every day" },
    maxRepsQ: "How many push-ups can you do in one set?",
    maxRepsSub: "Honestly — the daily goal is built from this.",
    dailyGoal: "Your daily goal", repsPerDayLong: "reps per day",
    breakdown: (r, s) => `${r} in one set × ${s} sets`,
    gender: "Gender", age: "Age", height: "Height", weight: "Weight", level: "Fitness level",
    beforeStart: "Before you start",
    startPointNote: "Your starting point — at the finish you'll see how far you've come.",
    maxRepsShort: "Max reps in one set",
    photoBefore: "Photo BEFORE",
    takePhoto: "Take a photo", retake: "Retake",
    photoHiddenNote: "The photo stays hidden until the finish — then it appears next to your AFTER photo.",
    beforeAfter: "Before / After", beforeLabel: "Before", afterLabel: "After",
    opensAtFinish: "Opens at the finish",
    finishDay: (n) => `Finish: day ${n}`,
    recordVideo: "Record video",
    newChallenge: "New challenge", exercise: "Exercise",
    repsPerDayField: "Reps per day", duration: "Duration (days)",
    missedDays: "Missed days",
    missNames: { never: "None", oneTotal: "1 per challenge", onePerTwoWeeks: "1 per 2 weeks" },
    buyIn: "Buy-in", publicChallenge: "Public challenge",
    buyInNote: "The buy-in is deducted from your balance right away.",
  },
  ru: {
    appName: "FitStake",
    yours: "Твои", challengesTab: "Челленджи", statsTab: "Статистика", profileTab: "Профиль",
    yourChallenges: "Твои челленджи", allTimeReps: "Повторов за всё время",
    activeChallenges: (n) => `Активных: ${n}`,
    doneTodayOf: (a, b) => `Сегодня: ${a}/${b}`,
    noChallenges: "Ты пока не в игре. Вступи в челлендж и поставь коины на кон.",
    challenges: "Челленджи", create: "Создать",
    createChallenge: "Создать челлендж",
    startTodays: "Начать тренировку дня",
    isPublic: "Публичный", isPrivate: "Приватный",
    dayOf: (a, b) => `День ${a} из ${b}`,
    members: (n) => `Участников: ${n}`,
    eliminated: (n) => `Выбыло: ${n}`,
    prizePool: "Призовой фонд", youdWin: "Заберёшь",
    challengeTotal: "Всего за челлендж", today: "Сегодня",
    extraReps: "Экстра-повторы",
    doTodays: { pushups: "Отжимания за сегодня", squats: "Приседания за сегодня" },
    doCombo: "Комбо за сегодня",
    comboName: "Комбо",
    leaderboard: "Таблица итогов", more: (n) => `и ещё ${n}`, you: "Ты",
    rules: "Правила",
    rulesEvery: "Каждый день:",
    rulesSets: "Норму можно набирать любым числом подходов в течение дня.",
    rulesCamera: "Каждый повтор проверяет камера в реальном времени.",
    rulesRuns: (n) => `Челлендж идёт ${n} дней.`,
    rulesBuyIn: (s) => `Взнос: ${s}. Вылетел — он остаётся в банке для дошедших.`,
    missRules: {
      never: "Пропускать нельзя: пропустил день — выбыл. Банк делится между всеми, кто дошёл до конца.",
      oneTotal: "Можно пропустить 1 день за весь челлендж, больше — выбываешь. Банк делится между всеми, кто дошёл до конца.",
      onePerTwoWeeks: "Можно пропускать 1 день раз в 2 недели, больше — выбываешь. Банк делится между всеми, кто дошёл до конца.",
    },
    sharedNote: "Общий челлендж. Пока нет сервера, у каждого свой прогресс на своём телефоне.",
    joinFor: (s) => `Вступить за ${s}`,
    notEnough: "Не хватает коинов",
    socialDone: (a, b) => `Сегодня уже сделали: ${a} из ${b}`,
    yesterdayOut: (n) => `Вчера выбыло: ${n}`,
    balance: "Баланс", testCurrency: "Тестовая валюта — настоящие деньги не участвуют.",
    currency: "Валюта",
    yourData: "Твои данные", measurements: "Замеры",
    photosSection: "Фото До / После",
    noPhotos: "Вступи в челлендж с фото ДО — оно появится здесь.",
    dailyActivity: "Дневная активность", weeklyVolume: "Недельный объём",
    scheduleSection: "Расписание",
    startingBalance: "Стартовый баланс", buyInTx: (t) => `Взнос: ${t}`,
    resetProgress: "Сбросить весь прогресс",
    resetConfirm: "Удалить профиль и весь прогресс?",
    share: "Поделиться", linkCopied: "Ссылка скопирована",
    exercises: { pushups: "Отжимания", squats: "Приседания" },
    reps: "Повторы", done: "Готово", finish: "Завершить",
    goalReached: "Цель выполнена!",
    pointCamera: "Наведи камеру на себя",
    bothArms: "В кадре должны быть обе руки целиком",
    bothLegs: "В кадре должны быть обе ноги целиком",
    wholeBody: "В кадре должно быть всё тело целиком",
    loading: "Загружаю модель…",
    cameraDenied: "Нет доступа к камере. Разреши его в настройках браузера и обнови страницу.",
    tagline: "Каждый повтор проверяет камера. Коины на кону. Пропустил лишний день — вылетел.",
    getStarted: "Начать", continue: "Дальше", letsGo: "Погнали",
    yourName: "Как тебя зовут?", namePlaceholder: "Имя",
    yourGender: "Твой пол", male: "Мужской", female: "Женский", other: "Другой",
    yourAge: "Твой возраст", yourHeight: "Твой рост", yourWeight: "Твой вес",
    years: (n) => `${n} лет`, cm: (n) => `${n} см`, kg: (n) => `${n} кг`,
    yourLevel: "Твоя физуха",
    levels: { beginner: "Новичок", regular: "Занимаюсь", athlete: "Атлет" },
    levelSubs: { beginner: "Почти не тренируюсь", regular: "Пару раз в неделю", athlete: "Почти каждый день" },
    maxRepsQ: "Сколько отжиманий делаешь за один подход?",
    maxRepsSub: "Честно — из этого посчитаем дневную норму.",
    dailyGoal: "Твоя дневная норма", repsPerDayLong: "повторов в день",
    breakdown: (r, s) => `${r} за подход × ${s} подхода`,
    gender: "Пол", age: "Возраст", height: "Рост", weight: "Вес", level: "Физуха",
    beforeStart: "Перед стартом",
    startPointNote: "Твоя точка отсчёта — на финише увидишь, как далеко ушёл.",
    maxRepsShort: "Максимум за подход",
    photoBefore: "Фото ДО",
    takePhoto: "Сделать фото", retake: "Переснять",
    photoHiddenNote: "Фото скрыто до финиша — там оно встанет рядом с фото ПОСЛЕ.",
    beforeAfter: "До / После", beforeLabel: "До", afterLabel: "После",
    opensAtFinish: "Откроется на финише",
    finishDay: (n) => `Финиш: день ${n}`,
    recordVideo: "Записать видео",
    newChallenge: "Новый челлендж", exercise: "Упражнение",
    repsPerDayField: "Повторов в день", duration: "Длительность (дней)",
    missedDays: "Пропуски дней",
    missNames: { never: "Нельзя", oneTotal: "1 за челлендж", onePerTwoWeeks: "1 в 2 недели" },
    buyIn: "Взнос", publicChallenge: "Публичный челлендж",
    buyInNote: "Взнос сразу списывается с баланса.",
  },
};

const t = () => STR[state.lang];

// ============================ состояние ============================

const KEY = "mychallenge.v2";
const OLD_KEY = "mychallenge.v1";
const SETS_PER_DAY = { beginner: 2, regular: 3, athlete: 4 };

const uid = () => (crypto.randomUUID?.() ?? String(Math.random()).slice(2));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const dailyGoalFor = (level, maxReps) =>
  Math.min(300, Math.max(10, Math.round((maxReps * SETS_PER_DAY[level]) / 10) * 10));

const dayKey = (d = new Date()) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

const goal = (exercise, repsPerDay) => ({ exercise, repsPerDay });

const challenge = (o) => ({
  id: uid(), goals: [goal("pushups", 50)], missPolicy: "oneTotal", myTodayReps: {}, myTotalReps: 0, shared: false, before: null, ...o,
});

// Единственный стартовый челлендж — уже вступлен, день 1.
const defaultChallenges = () => [
  challenge({
    title: "Сомнительный Челендж",
    goals: [goal("pushups", 150), goal("squats", 50)],
    durationDays: 30, buyIn: 100, isPublic: false,
    currentDay: 1, yesterdayDropouts: 0,
    participants: [{ id: uid(), name: "", isMe: true, out: false, todayReps: 0 }],
  }),
];

function freshState() {
  return {
    lang: navigator.language?.startsWith("ru") ? "ru" : "en",
    onboarded: false,
    profile: { name: "", gender: "male", age: 25, height: 178, weight: 75, level: "regular", maxReps: 15 },
    dailyGoal: 50,
    balance: 400,
    transactions: [
      { id: uid(), kind: "buyIn", title: "Сомнительный Челендж", amount: -100 },
      { id: uid(), kind: "start", amount: 500 },
    ],
    totalReps: 0,
    challenges: defaultChallenges(),
    history: [],
    measurements: [],
    voice: false,
    currencyUSD: true,
    tab: "yours",
  };
}

let state = load();
let detailId = null;

/// Старые сохранения имели exercise/repsPerDay и число myTodayReps — переводим в goals.
function migrateChallenge(c) {
  if (!c.goals) {
    c.goals = [goal(c.exercise ?? "pushups", c.repsPerDay ?? 50)];
    delete c.exercise;
    delete c.repsPerDay;
  }
  if (typeof c.myTodayReps !== "object" || c.myTodayReps === null) {
    c.myTodayReps = { [c.goals[0].exercise]: c.myTodayReps || 0 };
  }
  return c;
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved?.challenges) {
      saved.challenges.forEach(migrateChallenge);
      return { ...freshState(), ...saved };
    }
  } catch {}
  // Хранилище v1: профиль переносим, тестовые челленджи и историю выкидываем.
  try {
    const old = JSON.parse(localStorage.getItem(OLD_KEY));
    if (old?.onboarded) {
      const fresh = freshState();
      fresh.lang = old.lang ?? fresh.lang;
      fresh.onboarded = true;
      fresh.profile = { ...fresh.profile, ...old.profile };
      fresh.dailyGoal = old.dailyGoal ?? fresh.dailyGoal;
      fresh.voice = !!old.voice;
      fresh.currencyUSD = old.currencyUSD ?? true;
      fresh.measurements = [{ date: dayKey(), weight: fresh.profile.weight, maxReps: fresh.profile.maxReps }];
      localStorage.removeItem(OLD_KEY);
      return fresh;
    }
  } catch {}
  return freshState();
}

function save() {
  localStorage.setItem(KEY, JSON.stringify(state));
}

const byId = (id) => state.challenges.find((c) => c.id === id);
const me = (c) => c.participants.find((p) => p.isMe);
const isJoined = (c) => !!me(c);
const activeOf = (c) => c.participants.filter((p) => !p.out);
const potOf = (c) => c.buyIn * c.participants.length;
const payoutOf = (c) => Math.floor(potOf(c) / Math.max(activeOf(c).length, 1));
const myName = () => state.profile.name || t().you;

// Валюта отображения: $ или местная по региону браузера (реальных денег нет).
const EU = ["DE", "FR", "ES", "IT", "NL", "PT", "AT", "BE", "FI", "IE", "GR", "SK", "SI", "LV", "LT", "EE", "LU", "CY", "MT", "HR"];
const REGION_CURRENCY = {
  TH: "THB", RU: "RUB", UA: "UAH", BY: "BYN", KZ: "KZT", GB: "GBP", PL: "PLN", TR: "TRY",
  IN: "INR", ID: "IDR", VN: "VND", CA: "CAD", AU: "AUD", BR: "BRL", MX: "MXN", JP: "JPY",
  KR: "KRW", CN: "CNY", GE: "GEL", AM: "AMD", AZ: "AZN", UZ: "UZS", KG: "KGS", MD: "MDL",
  RS: "RSD", AE: "AED", IL: "ILS", EG: "EGP",
};

function localCurrency() {
  try {
    const region = new Intl.Locale(navigator.language).maximize().region;
    if (EU.includes(region)) return "EUR";
    return REGION_CURRENCY[region] ?? "USD";
  } catch {
    return "USD";
  }
}

function curSymbol(code) {
  try {
    return new Intl.NumberFormat(navigator.language, { style: "currency", currency: code })
      .formatToParts(0).find((p) => p.type === "currency").value;
  } catch {
    return "$";
  }
}

// Символ перед числом + разделители тысяч: $2,350 — как CoinAmount в iOS.
const money = (n) =>
  `${curSymbol(state.currencyUSD ? "USD" : localCurrency())}${Number(n).toLocaleString(state.lang === "ru" ? "ru-RU" : "en-US")}`;

// Комбо-хелперы: у челленджа несколько упражнений, каждое со своей нормой.
const isCombo = (c) => c.goals.length > 1;
const normOf = (c) => c.goals.reduce((sum, g) => sum + g.repsPerDay, 0);
const todayOf = (c, exercise) => c.myTodayReps[exercise] ?? 0;
const todayTotal = (c) => c.goals.reduce((sum, g) => sum + todayOf(c, g.exercise), 0);
/// День закрыт, когда выполнена норма КАЖДОГО упражнения: экстра приседы не гасят отжимания.
const todayDone = (c) => c.goals.every((g) => todayOf(c, g.exercise) >= g.repsPerDay);
const doneTodayCount = (c) => activeOf(c).filter((p) => p.todayReps >= normOf(c)).length;
const goalsNames = (c) => c.goals.map((g) => t().exercises[g.exercise]).join(" + ");
const goalsLabel = (c) => c.goals.map((g) => `${t().exercises[g.exercise]} ${g.repsPerDay}`).join(" + ");
const ctaText = (c) => (isCombo(c) ? t().doCombo : t().doTodays[c.goals[0].exercise]);

// ============================ действия ============================

function spend(amount, title) {
  if (state.balance < amount) return false;
  state.balance -= amount;
  state.transactions.unshift({ id: uid(), kind: "buyIn", title, amount: -amount });
  return true;
}

function join(c, before = null) {
  if (isJoined(c) || !spend(c.buyIn, c.title)) return false;
  c.participants.unshift({ id: uid(), name: state.profile.name, isMe: true, out: false, todayReps: 0 });
  if (before) c.before = before;
  save();
  return true;
}

/// Фото ДО сжимаем до 640px jpeg — иначе dataURL раздует localStorage.
function compressImage(file, maxSide = 640) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(img.src);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
    };
    img.src = URL.createObjectURL(file);
  });
}

/// Мини-онбординг перед вступлением: вес, максимум за подход, фото ДО.
function openJoinSheet(c) {
  const draft = { weight: state.profile.weight, maxReps: state.profile.maxReps, photo: null };
  const backdrop = document.createElement("div");
  backdrop.className = "sheet-bg";

  const paint = () => {
    backdrop.innerHTML = `
      <div class="sheet">
        <div class="row between">
          <span class="display" style="font-size:22px">${t().beforeStart}</span>
          <button class="icon-btn" data-cancel>✕</button>
        </div>
        <span class="muted" style="font-size:14px">${t().startPointNote}</span>
        <div class="field"><span class="label">${t().weight}</span>
          <div class="stepper"><button data-adjust="weight:-1">−</button><span>${t().kg(draft.weight)}</span><button data-adjust="weight:1">+</button></div></div>
        <div class="field"><span class="label">${t().maxRepsShort}</span>
          <div class="stepper"><button data-adjust="maxReps:-1">−</button><span>${draft.maxReps}</span><button data-adjust="maxReps:1">+</button></div></div>
        <div class="field"><span class="label">${t().photoBefore}</span>
          ${draft.photo ? `<img src="${draft.photo}" class="join-photo" alt="" />` : ""}
          <button class="btn ghost" data-photo>📷 ${draft.photo ? t().retake : t().takePhoto}</button>
          <input type="file" accept="image/*" capture="user" data-file hidden />
          <span class="muted" style="font-size:13px">${t().photoHiddenNote}</span></div>
        <button class="btn" data-confirm>${t().joinFor(money(c.buyIn))}</button>
      </div>`;
  };
  paint();
  document.body.append(backdrop);

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("[data-cancel]")) return backdrop.remove();
    const adjust = e.target.closest("[data-adjust]");
    if (adjust) {
      const [field, delta] = adjust.dataset.adjust.split(":");
      const [min, max] = field === "weight" ? [35, 180] : [1, 120];
      draft[field] = Math.min(max, Math.max(min, draft[field] + Number(delta)));
      return paint();
    }
    if (e.target.closest("[data-photo]")) return backdrop.querySelector("[data-file]").click();
    if (e.target.closest("[data-confirm]")) {
      if (!join(c, draft)) return toast(t().notEnough);
      backdrop.remove();
      render();
    }
  });
  backdrop.addEventListener("change", async (e) => {
    const file = e.target.matches("[data-file]") && e.target.files?.[0];
    if (file) {
      draft.photo = await compressImage(file);
      paint();
    }
  });
}

/// Дневной журнал для «Статистики»: по записи на челлендж в день.
function log(c, total) {
  const key = dayKey();
  let day = state.history.find((h) => h.date === key);
  if (!day) {
    day = { date: key, entries: [] };
    state.history.push(day);
  }
  let entry = day.entries.find((en) => en.title === c.title);
  if (!entry) {
    entry = { title: c.title, norm: normOf(c), reps: 0 };
    day.entries.push(entry);
  }
  entry.reps += total;
  entry.norm = normOf(c);
}

/// counts = { pushups: 12, squats: 5 } — повторы подхода по упражнениям.
function addReps(c, counts) {
  const total = Object.values(counts).reduce((sum, n) => sum + n, 0);
  if (total <= 0) return;
  state.totalReps += total;
  if (!c) return save();
  const mine = me(c);
  if (!mine) return save();
  for (const [exercise, n] of Object.entries(counts)) {
    if (n > 0) c.myTodayReps[exercise] = (c.myTodayReps[exercise] ?? 0) + n;
  }
  c.myTotalReps += total;
  mine.todayReps = todayTotal(c);
  log(c, total);
  save();
}

// ============================ рендер ============================

const app = document.getElementById("app");

function render() {
  if (!state.onboarded) return renderOnboarding();
  if (detailId && byId(detailId)) return renderDetail(byId(detailId));
  detailId = null;
  if (state.tab === "challenges") renderChallengeList();
  else if (state.tab === "stats") renderStats();
  else if (state.tab === "profile") renderProfile();
  else renderYours();
}

const tabbar = () => `
  <nav class="tabbar">
    ${[["challenges", "🔥", t().challengesTab], ["yours", "🏆", t().yours], ["stats", "📊", t().statsTab], ["profile", "👤", t().profileTab]]
      .map(([id, icon, name]) => `
        <button data-tab="${id}" class="${state.tab === id ? "on" : ""}">
          <span class="tab-icon">${icon}</span><span class="tab-name">${name}</span>
        </button>`).join("")}
  </nav>`;

const bar = (fraction, green) =>
  `<div class="bar"><i class="${green ? "green" : ""}" style="width:${Math.min(100, Math.max(0, fraction * 100))}%"></i></div>`;

/// Точная копия iOS ChallengeCard: без дублей-чипов, «Сегодня» — самое крупное
/// число, деньги приглушённым изумрудом, ▶ сразу запускает камеру.
function challengeCard(c) {
  const joined = isJoined(c);
  const done = joined && todayDone(c);
  const eliminated = c.participants.length - activeOf(c).length;

  const todayRows = !joined ? "" : c.goals.map((g) => {
    const reps = todayOf(c, g.exercise);
    const goalDone = reps >= g.repsPerDay;
    return `
      <div class="stack" style="gap:5px">
        <div class="row between" style="align-items:baseline">
          <span class="label">${t().exercises[g.exercise]}</span>
          <span class="money ${goalDone ? "green" : ""}" style="font-size:28px">${reps} / ${g.repsPerDay}</span>
        </div>
        ${bar(reps / g.repsPerDay, goalDone)}
      </div>`;
  }).join("");

  const moneyRow = joined
    ? `<div class="spread">
        <div class="stack"><span class="label">${t().challengeTotal}</span><span class="money" style="font-size:20px">${c.myTotalReps}</span></div>
        <div class="stack" style="align-items:flex-end"><span class="label">${t().prizePool}</span><span class="money green" style="font-size:16px">${money(potOf(c))}</span></div>
      </div>`
    : `<div class="spread">
        <div class="stack"><span class="label">${t().prizePool}</span><span class="money green" style="font-size:26px">${money(potOf(c))}</span></div>
        <div class="stack" style="align-items:flex-end"><span class="label">${t().youdWin}</span><span class="money" style="font-size:20px">${money(payoutOf(c))}</span></div>
      </div>`;

  return `
  <div class="card link ${done ? "money-border" : ""}" data-open="${c.id}" role="button" tabindex="0">
    <div class="row between" style="align-items:flex-start;gap:10px">
      <span class="card-title">${esc(c.title)}</span>
      <span class="badge" style="color:${c.isPublic ? "var(--text-2)" : "#b06cff"};border-color:${c.isPublic ? "rgba(255,255,255,.25)" : "rgba(176,108,255,.5)"}">
        ${c.isPublic ? t().isPublic : t().isPrivate}
      </span>
    </div>
    <div class="row between" style="margin-top:12px">
      ${joined ? "<span></span>" : `<span class="label">${goalsLabel(c)}</span>`}
      <span class="label">${t().dayOf(c.currentDay, c.durationDays)}</span>
    </div>
    <div style="margin-top:10px">${bar(c.currentDay / c.durationDays)}</div>
    ${joined ? `<div class="stack" style="gap:12px;margin-top:14px">${todayRows}</div>` : ""}
    <div style="margin-top:14px">${moneyRow}</div>
    <hr style="margin:14px 0 0" />
    <div class="row between" style="margin-top:12px">
      <span class="meta">
        <span>${t().members(c.participants.length)}</span>
        ${eliminated ? `<span class="red">${t().eliminated(eliminated)}</span>` : ""}
      </span>
      ${joined && !done ? `<button class="play-btn" data-session="${c.id}" aria-label="Play">▶</button>` : ""}
    </div>
  </div>`;
}

function renderYours() {
  const mine = state.challenges.filter(isJoined);
  const done = mine.filter(todayDone).length;
  const nextUp = mine.find((c) => !todayDone(c));
  app.innerHTML = `
    <div class="screen">
      <div class="top"><h1 class="page-title">${t().yourChallenges}</h1>${langButton()}</div>
      <div class="card hero">
        <span class="label">${t().allTimeReps}</span>
        <span class="value">${state.totalReps}</span>
        ${mine.length ? `<div class="meta" style="justify-content:center">
          <span>${t().activeChallenges(mine.length)}</span>
          <span class="${done === mine.length ? "green" : ""}">${t().doneTodayOf(done, mine.length)}</span>
        </div>` : ""}
      </div>
      ${nextUp ? `<button class="btn" data-session="${nextUp.id}">▶ ${t().startTodays}</button>` : ""}
      ${mine.length
        ? mine.map(challengeCard).join("")
        : `<div class="card hero"><span class="onb-flame">🔥</span><span class="muted">${t().noChallenges}</span></div>`}
    </div>
    ${tabbar()}`;
}

function renderChallengeList() {
  app.innerHTML = `
    <div class="screen">
      <div class="top">
        <h1 class="page-title">${t().challenges}</h1>
        <div class="top-actions">
          ${langButton()}
          <button class="create-pill" data-create>＋ ${t().create}</button>
        </div>
      </div>
      ${state.challenges.map(challengeCard).join("")}
      <button class="btn" data-create>${t().createChallenge}</button>
    </div>
    ${tabbar()}`;
}

/// Статистика, как в iOS StatsView: недельный объём, дневная активность, журнал.
function renderStats() {
  const days = [...Array(30)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (29 - i));
    return dayKey(d);
  });
  const reps = days.map((k) => state.history.find((h) => h.date === k)?.entries.reduce((s, e) => s + e.reps, 0) ?? 0);
  const maxDay = Math.max(...reps, 1);
  const bars = reps.map((v, i) => {
    const h = Math.max(Math.round((v / maxDay) * 78), 2);
    return `<rect x="${i * 10 + 2}" y="${96 - h}" width="6" height="${h}" rx="2" fill="${v ? "url(#dg)" : "rgba(255,255,255,.07)"}"/>`;
  }).join("");

  // Последние 4 полные недели (28 дней из 30).
  const weeks = [0, 1, 2, 3].map((w) => reps.slice(2 + w * 7, 9 + w * 7).reduce((a, b) => a + b, 0));
  const maxWeek = Math.max(...weeks, 1);
  const pts = weeks.map((v, i) => [15 + i * 90, Math.round(88 - (v / maxWeek) * 66)]);
  const line = pts.map((p) => p.join(",")).join(" ");

  const mine = state.challenges.filter(isJoined);
  const todayRows = mine.map((c) => {
    const done = todayDone(c);
    return `<div class="row between"><span style="font-size:14px">${esc(c.title)}</span>
      <span class="money ${done ? "green" : ""}" style="font-size:14px">${todayTotal(c)} / ${normOf(c)}${done ? " ✓" : ""}</span></div>`;
  }).join("");
  const past = [...state.history].filter((h) => h.date !== dayKey()).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 14);
  const pastHTML = past.map((h) => `
    <div class="card stack" style="gap:10px">
      <span class="badge" style="align-self:flex-start;color:var(--text-2);border-color:var(--border)">${h.date}</span>
      ${h.entries.map((en) => `<div class="row between"><span style="font-size:14px">${esc(en.title)}</span>
        <span class="money ${en.reps >= en.norm ? "green" : ""}" style="font-size:14px">${en.reps} / ${en.norm}</span></div>`).join("")}
    </div>`).join("");

  app.innerHTML = `
    <div class="screen">
      <div class="top"><h1 class="page-title">${t().statsTab}</h1>${langButton()}</div>
      <div class="card">
        <span class="label">${t().weeklyVolume}</span>
        <svg viewBox="0 0 300 100" style="width:100%;margin-top:10px;display:block">
          <line x1="0" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,.08)"/>
          <polygon points="15,90 ${line} 285,90" fill="rgba(77,194,128,.16)"/>
          <polyline points="${line}" fill="none" stroke="var(--money)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
          ${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="var(--money)"/>`).join("")}
        </svg>
      </div>
      <div class="card">
        <span class="label">${t().dailyActivity}</span>
        <svg viewBox="0 0 300 100" style="width:100%;margin-top:10px;display:block">
          <defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stop-color="var(--accent)"/>
            <stop offset="1" stop-color="var(--accent)" stop-opacity=".2"/>
          </linearGradient></defs>
          <line x1="0" y1="96" x2="300" y2="96" stroke="rgba(255,255,255,.08)"/>
          ${bars}
        </svg>
      </div>
      ${mine.length ? `<span class="label">${t().today}</span>
      <div class="card stack" style="gap:10px">${todayRows}</div>` : ""}
      ${pastHTML}
    </div>
    ${tabbar()}`;
}

const PROF_LIMITS = { age: [14, 80], height: [120, 220], weight: [35, 180], maxReps: [1, 120] };

/// Профиль вместо Кошелька, как в iOS: данные, замеры, фото, баланс внизу.
function renderProfile() {
  const p = state.profile;
  const numRow = (label, field) => `
    <div class="stepper">
      <span class="stepper-label">${label}</span>
      <button data-prof="${field}:-1">−</button>
      <input class="nr-input" type="number" inputmode="numeric" data-prof-input="${field}" value="${p[field]}" />
      <button data-prof="${field}:1">+</button>
    </div>`;
  const segRow = (field, items) => `<div class="seg">${items
    .map(([v, l]) => `<button data-profset="${field}:${v}" class="${p[field] === v ? "on" : ""}">${l}</button>`).join("")}</div>`;
  const withPhoto = state.challenges.filter((c) => isJoined(c) && c.before?.photo);

  app.innerHTML = `
    <div class="screen">
      <div class="top"><h1 class="page-title">${t().profileTab}</h1>${langButton()}</div>
      <span class="label">${t().yourData}</span>
      <div class="card stack" style="gap:10px">
        ${segRow("gender", [["male", t().male], ["female", t().female], ["other", t().other]])}
        ${numRow(t().age, "age")}
        ${numRow(t().height, "height")}
        ${numRow(t().weight, "weight")}
        ${numRow(t().maxRepsShort, "maxReps")}
        ${segRow("level", ["beginner", "regular", "athlete"].map((l) => [l, t().levels[l]]))}
        <div class="row between" style="margin-top:2px">
          <span class="label">${t().dailyGoal}</span>
          <span class="money" style="font-size:18px">${state.dailyGoal}</span>
        </div>
      </div>
      <span class="label">${t().measurements}</span>
      <div class="card stack" style="gap:12px">
        ${state.measurements.length ? state.measurements.map((m) => `
          <div class="row between">
            <span class="muted" style="font-size:13px">${m.date}</span>
            <span style="font-weight:600">${t().kg(m.weight)} · ${m.maxReps}</span>
          </div>`).join("") : `<span class="muted" style="font-size:14px">—</span>`}
      </div>
      <span class="label">${t().photosSection}</span>
      ${withPhoto.length ? `<div class="photo-grid">${withPhoto.map((c) => `
        <div class="ba-slot">
          <div class="ba-frame"><img src="${c.before.photo}" class="ba-img" alt="" />
            <div class="ba-lock">🔒<br>${t().opensAtFinish}</div></div>
          <span class="label" style="letter-spacing:0">${esc(c.title)}</span>
        </div>`).join("")}</div>`
      : `<div class="card"><span class="muted" style="font-size:14px">${t().noPhotos}</span></div>`}
      <span class="label">${t().balance}</span>
      <div class="card hero">
        <span class="value green" style="font-size:44px">${money(state.balance)}</span>
        <span class="muted" style="font-size:12px">${t().testCurrency}</span>
      </div>
      ${localCurrency() !== "USD" ? `
      <div class="card row between">
        <span class="label">${t().currency}</span>
        <div class="seg" style="flex:1;max-width:260px" data-currency>
          <button data-usd="true" class="${state.currencyUSD ? "on" : ""}">$ USD</button>
          <button data-usd="false" class="${state.currencyUSD ? "" : "on"}">${curSymbol(localCurrency())} ${localCurrency()}</button>
        </div>
      </div>` : ""}
      <div class="card">
        ${state.transactions.map((tx, i) => `
          <div class="row between" style="padding:12px 0">
            <span>${tx.kind === "start" ? t().startingBalance : t().buyInTx(esc(tx.title))}</span>
            <span class="money ${tx.amount > 0 ? "green" : "red"}">${tx.amount > 0 ? "+" : "−"}${money(Math.abs(tx.amount))}</span>
          </div>
          ${i < state.transactions.length - 1 ? "<hr />" : ""}`).join("")}
      </div>
      <button class="btn ghost" data-reset>${t().resetProgress}</button>
    </div>
    ${tabbar()}`;
}

function rankBadge(rank) {
  return ["🥇", "🥈", "🥉"][rank - 1] ?? `${rank}.`;
}

function leaderRow(p, rank, repsPerDay) {
  const done = p.todayReps >= repsPerDay;
  const name = p.isMe ? myName() : p.name;
  return `
    <div class="lb-row ${p.out ? "out" : ""}">
      <span class="rank">${rankBadge(rank)}</span>
      <span class="avatar">${p.isMe ? "🧍" : esc(name.slice(0, 1))}</span>
      <span class="lb-body">
        <span class="lb-name ${p.isMe ? "me" : ""}">${esc(name)}</span>
        ${p.out ? "" : bar(p.todayReps / repsPerDay, done)}
      </span>
      ${p.out
        ? `<span class="red">✕</span>`
        : `<span class="lb-score ${done ? "green" : ""}">${p.todayReps} / ${repsPerDay}</span>`}
    </div>`;
}

function leaderboard(c) {
  const norm = normOf(c);
  const ranked = [...c.participants].sort((a, b) => {
    if (a.out !== b.out) return a.out ? 1 : -1;
    if (a.todayReps !== b.todayReps) return b.todayReps - a.todayReps;
    return a.isMe ? -1 : b.isMe ? 1 : 0;
  });
  const top = ranked.slice(0, 10);
  const myRank = ranked.findIndex((p) => p.isMe) + 1;
  const meBelow = myRank > 10;
  const hidden = ranked.length - top.length - (meBelow ? 1 : 0);
  return `
    <div class="card lb">
      <span class="label">${t().leaderboard}</span>
      ${top.map((p, i) => leaderRow(p, i + 1, norm)).join("")}
      ${hidden > 0 ? `<span class="label">${t().more(hidden)}</span>` : ""}
      ${meBelow ? `<hr />${leaderRow(me(c), myRank, norm)}` : ""}
    </div>`;
}

function renderDetail(c) {
  const joined = isJoined(c);
  const done = joined && todayDone(c);
  const cta = joined
    ? `<button class="btn ${done ? "green" : ""}" data-session="${c.id}">${done ? `➕ ${t().extraReps}` : `🔥 ${ctaText(c)}`}</button>`
    : `<button class="btn" data-join="${c.id}">${t().joinFor(money(c.buyIn))}</button>`;

  const potCard = `
    <div class="card">
      <div class="spread">
        <div class="stack"><span class="label">${t().prizePool}</span><span class="money green" style="font-size:36px">${money(potOf(c))}</span></div>
        <div class="stack" style="align-items:flex-end"><span class="label">${t().youdWin}</span><span class="money" style="font-size:22px">${money(payoutOf(c))}</span></div>
      </div>
      <div style="margin:14px 0">${bar(c.currentDay / c.durationDays)}</div>
      <div class="meta">
        <span>${goalsNames(c)}</span>
        <span>${t().dayOf(c.currentDay, c.durationDays)}</span>
        <span>${t().members(c.participants.length)}</span>
      </div>
    </div>`;

  // Полный свод правил: норма, подходы, камера, срок, пропуски, взнос.
  const rulesCard = `
    <div class="card">
      <span class="label">${t().rules}</span>
      <div class="rules">
        <div>🔥 ${t().rulesEvery} <b style="color:#fff">${goalsLabel(c)}</b></div>
        <div>📊 ${t().rulesSets}</div>
        <div>📷 ${t().rulesCamera}</div>
        <div>📅 ${t().rulesRuns(c.durationDays)}</div>
        <div>🚫 ${t().missRules[c.missPolicy]}</div>
        <div>💰 ${t().rulesBuyIn(money(c.buyIn))}</div>
      </div>
      ${c.shared ? `<p class="muted" style="margin-top:10px;font-size:13px">${t().sharedNote}</p>` : ""}
    </div>`;

  // Комбо: строка с прогрессом на каждое упражнение; одиночный — как раньше.
  const todayRows = c.goals.map((g, index) => {
    const reps = todayOf(c, g.exercise);
    const goalDone = reps >= g.repsPerDay;
    const label = isCombo(c) ? t().exercises[g.exercise] : t().today;
    return `
      <div class="row between" ${index > 0 ? 'style="margin-top:12px"' : ""}><span class="label">${label}</span>
        <span class="money ${goalDone ? "green" : ""}" style="font-size:${isCombo(c) ? 18 : 22}px">${reps} / ${g.repsPerDay}</span></div>
      <div style="margin-top:8px">${bar(reps / g.repsPerDay, goalDone)}</div>`;
  }).join("");

  // Фото ДО замылено до финиша; рядом пустой слот под ПОСЛЕ.
  const beforeAfterCard = c.before?.photo ? `
    <div class="card">
      <span class="label">${t().beforeAfter}</span>
      <div class="row" style="gap:12px;margin-top:12px;align-items:stretch">
        <div class="ba-slot">
          <div class="ba-frame"><img src="${c.before.photo}" class="ba-img" alt="" />
            <div class="ba-lock">🔒<br>${t().opensAtFinish}</div></div>
          <span class="label">${t().beforeLabel}</span>
        </div>
        <div class="ba-slot">
          <div class="ba-empty">📷<br>${t().finishDay(c.durationDays)}</div>
          <span class="label">${t().afterLabel}</span>
        </div>
      </div>
    </div>` : "";

  const joinedTop = `
    <div class="card hero">
      <span class="label">${t().challengeTotal}</span>
      <span class="value">${c.myTotalReps}</span>
      <span class="label">${goalsNames(c)}</span>
    </div>
    <div class="card ${done ? "money-border" : ""}">
      ${isCombo(c) ? `<div class="label" style="margin-bottom:12px">${t().today}</div>` : ""}
      ${todayRows}
    </div>
    ${cta}
    ${potCard}
    <div class="card">
      <div style="font-weight:700">🔥 ${t().socialDone(doneTodayCount(c), activeOf(c).length)}</div>
      ${c.yesterdayDropouts ? `<div style="font-weight:700;margin-top:8px">💀 ${t().yesterdayOut(c.yesterdayDropouts)}</div>` : ""}
    </div>
    ${rulesCard}
    ${beforeAfterCard}
    ${leaderboard(c)}
    ${cta}`;

  app.innerHTML = `
    <div class="screen">
      <div class="top">
        <button class="icon-btn" data-back>←</button>
        <span class="card-title" style="font-size:18px;flex:1;text-align:center">${esc(c.title)}</span>
        <button class="icon-btn" data-share="${c.id}" title="${t().share}">↗</button>
      </div>
      ${joined ? joinedTop : `${potCard}${cta}${rulesCard}${leaderboard(c)}`}
    </div>`;
}

const langButton = () => `<button class="icon-btn" data-lang>${state.lang === "ru" ? "EN" : "RU"}</button>`;

function toast(text) {
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  document.body.append(el);
  setTimeout(() => el.remove(), 1800);
}

// ============================ онбординг ============================

let step = 0;
const LAST_STEP = 8;

function renderOnboarding() {
  const p = state.profile;
  const goal = dailyGoalFor(p.level, p.maxReps);
  let body = "";

  const question = (title, sub, content) =>
    `<div class="onb-title">${title}</div>${sub ? `<p class="muted">${sub}</p>` : ""}${content}`;

  const options = (field, items) =>
    items.map(([value, title, sub]) => `
      <button class="option ${p[field] === value ? "on" : ""}" data-set="${field}" data-value="${value}">
        <span class="stack"><span class="option-title">${title}</span>${sub ? `<span class="muted" style="font-size:13px">${sub}</span>` : ""}</span>
        <span class="mark">${p[field] === value ? "◉" : "◯"}</span>
      </button>`).join("");

  const wheel = (field, from, to, fmt) => {
    let html = `<select class="wheel" data-set="${field}">`;
    for (let v = from; v <= to; v++) html += `<option value="${v}" ${p[field] === v ? "selected" : ""}>${fmt(v)}</option>`;
    return html + "</select>";
  };

  switch (step) {
    case 0:
      body = `<div class="onb-hero">
        <span class="onb-flame">🔥</span>
        <span class="display" style="font-size:42px">${t().appName}</span>
        <p class="muted">${t().tagline}</p>
      </div>`;
      break;
    case 1:
      body = question(t().yourName, "", `<input class="text-input" data-name value="${esc(p.name)}" placeholder="${t().namePlaceholder}" autocomplete="name" />`);
      break;
    case 2:
      body = question(t().yourGender, "", `<div class="stack" style="gap:10px">${options("gender", [["male", t().male], ["female", t().female], ["other", t().other]])}</div>`);
      break;
    case 3: body = question(t().yourAge, "", wheel("age", 14, 80, t().years)); break;
    case 4: body = question(t().yourHeight, "", wheel("height", 120, 220, t().cm)); break;
    case 5: body = question(t().yourWeight, "", wheel("weight", 35, 180, t().kg)); break;
    case 6:
      body = question(t().yourLevel, "", `<div class="stack" style="gap:10px">${options("level",
        ["beginner", "regular", "athlete"].map((l) => [l, t().levels[l], t().levelSubs[l]]))}</div>`);
      break;
    case 7: body = question(t().maxRepsQ, t().maxRepsSub, wheel("maxReps", 1, 120, (v) => v)); break;
    default:
      body = `<div class="onb-hero">
        <span class="label">${t().dailyGoal}</span>
        <span class="money" style="font-size:68px;line-height:1">${goal}</span>
        <span class="label">${t().repsPerDayLong}</span>
        <p class="muted">${t().breakdown(p.maxReps, SETS_PER_DAY[p.level])}</p>
        <div class="card" style="width:100%;margin-top:16px;display:grid;gap:10px">
          ${[[t().gender, t()[p.gender]], [t().age, t().years(p.age)], [t().height, t().cm(p.height)],
             [t().weight, t().kg(p.weight)], [t().level, t().levels[p.level]]]
            .map(([k, v]) => `<div class="row between"><span class="label">${k}</span><span style="font-weight:600">${v}</span></div>`).join("")}
        </div>
      </div>`;
  }

  const cta = step === 0 ? t().getStarted : step === LAST_STEP ? t().letsGo : t().continue;
  app.innerHTML = `
    <div class="onb">
      <div class="onb-head">
        <button class="onb-back" data-back-step ${step === 0 ? "hidden" : ""}>←</button>
        ${bar(step / LAST_STEP)}
        ${step === 0 ? langButton() : ""}
      </div>
      <div class="onb-body">${body}</div>
      <button class="btn" data-next ${step === 1 && !p.name.trim() ? "disabled style=opacity:.4" : ""}>${cta}</button>
    </div>`;
}

// ============================ сессия с камерой ============================

function speak(text) {
  if (!state.voice) return;
  const utterance = new SpeechSynthesisUtterance(String(text));
  utterance.lang = state.lang === "ru" ? "ru-RU" : "en-US";
  utterance.rate = 1.1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

/// goals = [{ exercise, target, start }]; комбо считает оба упражнения параллельно.
async function openSession({ goals, onDone }) {
  const combo = goals.length > 1;
  const single = goals[0];
  const centerHTML = combo
    ? `<div class="combo-row">${goals.map((g) => `
        <div class="combo-col">
          <span class="label">${t().exercises[g.exercise]}</span>
          <span class="big-count combo" data-count="${g.exercise}">${g.start}</span>
          ${g.target ? `<span class="combo-target">/ ${g.target}</span>` : ""}
        </div>`).join("")}</div>`
    : `<div class="count-row">
         <span class="big-count" data-count="${single.exercise}">${single.start}</span>
         ${single.target ? `<span class="big-target">/ ${single.target}</span>` : ""}
       </div>
       <span class="label">${t().reps}</span>`;

  const overlay = document.createElement("div");
  overlay.className = "session";
  overlay.innerHTML = `
    <video playsinline muted autoplay></video>
    <canvas></canvas>
    <div class="session-ui">
      <div class="session-top">
        <button class="round" data-close>✕</button>
        <span style="flex:1"></span>
        <div class="session-side">
          <button class="round ${state.voice ? "on" : ""}" data-voice>${state.voice ? "🔊" : "🔇"}</button>
          <button class="round" data-record title="${t().recordVideo}">⏺</button>
        </div>
      </div>
      <span class="hint">${t().loading}</span>
      <div class="session-center">
        ${centerHTML}
      </div>
      <div class="session-bottom">
        <span class="angle"></span>
        <div data-action-slot style="width:100%"></div>
      </div>
    </div>`;
  document.body.append(overlay);

  const video = overlay.querySelector("video");
  const canvas = overlay.querySelector("canvas");
  const hint = overlay.querySelector(".hint");
  const angleEl = overlay.querySelector(".angle");
  const slot = overlay.querySelector("[data-action-slot]");
  const counterEls = Object.fromEntries(
    goals.map((g) => [g.exercise, overlay.querySelector(`[data-count="${g.exercise}"]`)]),
  );

  const counts = Object.fromEntries(goals.map((g) => [g.exercise, 0]));
  let goalAnnounced = false;
  let session = null;
  let recorder = null;
  let totalsText = !combo && single.target
    ? `${single.start} / ${single.target}`
    : goals.map((g) => g.start).join(" · ");

  const finish = () => {
    recorder?.stop();
    session?.stop();
    speechSynthesis.cancel();
    overlay.remove();
    onDone({ ...counts });
  };

  overlay.querySelector("[data-close]").onclick = finish;
  overlay.querySelector("[data-voice]").onclick = (e) => {
    state.voice = !state.voice;
    save();
    e.currentTarget.textContent = state.voice ? "🔊" : "🔇";
    e.currentTarget.classList.toggle("on", state.voice);
  };
  overlay.querySelector("[data-record]").onclick = (e) => {
    const button = e.currentTarget;
    if (recorder) {
      recorder.stop();
      recorder = null;
      button.textContent = "⏺";
      button.classList.remove("rec");
      return;
    }
    recorder = startRecordingMix(video, canvas, () => totalsText);
    if (recorder) {
      button.textContent = "⏹";
      button.classList.add("rec");
    }
  };

  function onFrame(results) {
    let allReached = true;
    let anyTracking = false;
    let allNoBody = true;
    const totalsNow = [];

    for (const result of results) {
      const goal = goals.find((g) => g.exercise === result.exercise);
      const total = goal.start + result.count;
      totalsNow.push(total);
      const reached = goal.target ? total >= goal.target : false;
      if (!reached) allReached = false;
      if (result.status === "up" || result.status === "down") anyTracking = true;
      if (result.status !== "noBody") allNoBody = false;

      if (result.count > counts[result.exercise]) {
        counts[result.exercise] = result.count;
        speak(total);
      }

      const el = counterEls[result.exercise];
      el.textContent = total;
      el.className = `big-count ${combo ? "combo " : ""}${reached ? "done" : result.status === "down" ? "down" : ""}`;
    }

    totalsText = !combo && single.target ? `${totalsNow[0]} / ${single.target}` : totalsNow.join(" · ");

    if (allReached && !goalAnnounced) {
      goalAnnounced = true;
      speak(t().goalReached);
    }

    if (!combo) {
      const angle = results[0]?.angle;
      angleEl.textContent = angle == null ? "" : `${Math.round(angle)}°`;
    }

    const message = anyTracking ? ""
      : allNoBody ? t().pointCamera
      : combo ? t().wholeBody
      : single.exercise === "squats" ? t().bothLegs : t().bothArms;
    hint.textContent = message;
    hint.style.display = message ? "" : "none";

    const sessionTotal = Object.values(counts).reduce((sum, n) => sum + n, 0);
    const wantButton = allReached ? "finish" : sessionTotal > 0 ? "done" : "";
    if (slot.dataset.shown !== wantButton) {
      slot.dataset.shown = wantButton;
      slot.innerHTML = wantButton
        ? `<button class="btn ${wantButton === "finish" ? "green" : ""}">${wantButton === "finish" ? `✓ ${t().finish}` : `✓ ${t().done}`}</button>`
        : "";
      if (wantButton) slot.querySelector("button").onclick = finish;
    }
  }

  try {
    session = await startSession({ video, canvas, exercises: goals.map((g) => g.exercise), onFrame });
    hint.textContent = t().pointCamera;
  } catch (error) {
    hint.textContent = t().cameraDenied;
    console.error(error);
  }
}

// ============================ запись трени ============================

/// Пишет в файл то, что на экране: зеркальная камера + скелет + счётчик.
/// По stop — системный шеринг (соцсети), фолбэк — скачивание файла.
function startRecordingMix(video, overlayCanvas, totalsFn) {
  if (!("MediaRecorder" in window) || !video.videoWidth) return null;
  const mix = document.createElement("canvas");
  mix.width = video.videoWidth;
  mix.height = video.videoHeight;
  const ctx = mix.getContext("2d");
  let running = true;

  (function draw() {
    if (!running) return;
    requestAnimationFrame(draw);
    ctx.save();
    ctx.translate(mix.width, 0);
    ctx.scale(-1, 1); // фронталка на экране зеркальная — пишем так же
    ctx.drawImage(video, 0, 0, mix.width, mix.height);
    ctx.drawImage(overlayCanvas, 0, 0, mix.width, mix.height);
    ctx.restore();
    // Счётчик не в самом низу: там его перекрывает интерфейс TikTok/Reels при шеринге.
    ctx.textAlign = "center";
    ctx.shadowColor = "rgba(0,0,0,.75)";
    ctx.shadowBlur = 16;
    ctx.font = `900 ${Math.round(mix.height / 9)}px "Helvetica Neue", "Arial Narrow", system-ui, sans-serif`;
    ctx.fillStyle = "#fff";
    ctx.fillText(totalsFn(), mix.width / 2, Math.round(mix.height * 0.83));
    ctx.font = `700 ${Math.round(mix.height * 0.022)}px ui-monospace, Menlo, monospace`;
    ctx.fillStyle = "rgba(255,255,255,.8)";
    ctx.fillText(t().reps.toUpperCase(), mix.width / 2, Math.round(mix.height * 0.865));
    ctx.shadowBlur = 0;
  })();

  const mime = MediaRecorder.isTypeSupported("video/mp4") ? "video/mp4"
    : MediaRecorder.isTypeSupported("video/webm;codecs=vp9") ? "video/webm;codecs=vp9"
    : "video/webm";
  const recorder = new MediaRecorder(mix.captureStream(30), { mimeType: mime, videoBitsPerSecond: 5_000_000 });
  const chunks = [];
  recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
  recorder.onstop = async () => {
    running = false;
    const type = mime.split(";")[0];
    const file = new File([new Blob(chunks, { type })], `my-challenge.${type.includes("mp4") ? "mp4" : "webm"}`, { type });
    if (navigator.canShare?.({ files: [file] })) {
      try { await navigator.share({ files: [file] }); return; } catch {}
    }
    const a = document.createElement("a");
    a.href = URL.createObjectURL(file);
    a.download = file.name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  };
  recorder.start();
  return recorder;
}

// ============================ шаринг ============================

const encode = (obj) => btoa(unescape(encodeURIComponent(JSON.stringify(obj))));
const decode = (text) => JSON.parse(decodeURIComponent(escape(atob(text))));

function shareLink(c) {
  const payload = { t: c.title, g: c.goals.map((g) => [g.exercise, g.repsPerDay]), d: c.durationDays, b: c.buyIn, m: c.missPolicy };
  return `${location.origin}${location.pathname}#c=${encode(payload)}`;
}

function importShared() {
  const match = location.hash.match(/^#c=(.+)$/);
  if (!match) return;
  history.replaceState(null, "", location.pathname);
  let payload;
  try { payload = decode(match[1]); } catch { return; }
  const shareId = `shared-${match[1].slice(0, 24)}`;
  if (state.challenges.some((c) => c.id === shareId)) return;
  // Старые ссылки несли e/r вместо списка целей.
  const goals = payload.g ? payload.g.map(([e, r]) => goal(e, r)) : [goal(payload.e ?? "pushups", payload.r ?? 50)];
  state.challenges.unshift(challenge({
    id: shareId, title: payload.t, goals,
    durationDays: payload.d, buyIn: payload.b, isPublic: true, missPolicy: payload.m,
    currentDay: 1, yesterdayDropouts: 0, participants: [], shared: true,
  }));
  save();
}

// ============================ создание челленджа ============================

function openCreate() {
  const draft = { title: "", mode: "pushups", reps: { pushups: state.dailyGoal, squats: state.dailyGoal }, durationDays: 30, buyIn: 50, isPublic: true, missPolicy: "oneTotal" };
  const backdrop = document.createElement("div");
  backdrop.className = "sheet-bg";

  const seg = (field, items) => `<div class="seg" data-seg="${field}">${items
    .map(([value, label]) => `<button data-value="${value}" class="${String(draft[field]) === String(value) ? "on" : ""}">${label}</button>`).join("")}</div>`;

  // Нормы: ввод с клавиатуры, ± — точная подстройка шагом 10 (как в iOS).
  const repsRows = () => {
    const exercises = draft.mode === "combo" ? ["pushups", "squats"] : [draft.mode];
    return exercises.map((exercise) => `
      <div class="stepper">
        <span class="stepper-label">${t().exercises[exercise]}</span>
        <button data-reps="-10" data-ex="${exercise}">−</button>
        <input class="nr-input" type="number" inputmode="numeric" data-reps-input="${exercise}" value="${draft.reps[exercise]}" />
        <button data-reps="10" data-ex="${exercise}">+</button>
      </div>`).join("");
  };

  const paint = () => {
    backdrop.innerHTML = `
      <div class="sheet">
        <div class="row between">
          <span class="card-title" style="font-size:22px">${t().newChallenge}</span>
          <button class="icon-btn" data-cancel>✕</button>
        </div>
        <input class="text-input" data-title value="${esc(draft.title)}" placeholder="100 Push-ups / 30 Days" />
        <span class="label" style="margin-top:4px">${t().exercise}</span>
        ${seg("mode", [["pushups", t().exercises.pushups], ["squats", t().exercises.squats], ["combo", t().comboName]])}
        ${repsRows()}
        <span class="label" style="margin-top:4px">${t().scheduleSection}</span>
        <div class="stepper">
          <span class="stepper-label">${t().duration}</span>
          <button data-dstep="-1">−</button>
          <input class="nr-input" type="number" inputmode="numeric" data-days value="${draft.durationDays}" />
          <button data-dstep="1">+</button>
        </div>
        <div class="field"><span class="label" style="font-size:10px;letter-spacing:.6px">${t().missedDays}</span>
          ${seg("missPolicy", Object.entries(t().missNames))}</div>
        <div class="field"><span class="label" style="font-size:10px;letter-spacing:.6px">${t().publicChallenge}</span>
          ${seg("isPublic", [[true, t().isPublic], [false, t().isPrivate]])}</div>
        <span class="label" style="margin-top:4px">${t().buyIn}</span>
        <div class="stepper">
          <span class="stepper-label">${curSymbol(state.currencyUSD ? "USD" : localCurrency())}</span>
          <button data-bstep="-10">−</button>
          <input class="nr-input" type="number" inputmode="numeric" data-buyin value="${draft.buyIn}" />
          <button data-bstep="10">+</button>
        </div>
        <span class="muted" style="font-size:13px">${t().buyInNote}</span>
        <button class="btn" data-submit ${draft.title.trim() ? "" : "disabled style=opacity:.4"}>${t().create}</button>
      </div>`;
  };
  paint();
  document.body.append(backdrop);

  backdrop.addEventListener("input", (e) => {
    if (e.target.matches("[data-title]")) {
      draft.title = e.target.value;
      backdrop.querySelector("[data-submit]").toggleAttribute("disabled", !draft.title.trim());
      backdrop.querySelector("[data-submit]").style.opacity = draft.title.trim() ? 1 : 0.4;
    }
    if (e.target.matches("[data-days]")) {
      draft.durationDays = Math.min(365, Math.max(1, Number(e.target.value) || 30));
    }
    if (e.target.matches("[data-buyin]")) {
      draft.buyIn = Math.min(10000, Math.max(1, Number(e.target.value) || 50));
    }
    if (e.target.matches("[data-reps-input]")) {
      const exercise = e.target.dataset.repsInput;
      draft.reps[exercise] = Math.min(500, Math.max(1, Number(e.target.value) || 1));
    }
  });

  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop || e.target.closest("[data-cancel]")) return backdrop.remove();

    const segButton = e.target.closest("[data-seg] button");
    if (segButton) {
      const field = segButton.parentElement.dataset.seg;
      const raw = segButton.dataset.value;
      draft[field] = raw === "true" ? true : raw === "false" ? false : isNaN(raw) ? raw : Number(raw);
      return paint();
    }

    const stepButton = e.target.closest("[data-reps]");
    if (stepButton) {
      const exercise = stepButton.dataset.ex;
      draft.reps[exercise] = Math.min(500, Math.max(1, draft.reps[exercise] + Number(stepButton.dataset.reps)));
      return paint();
    }
    if (e.target.closest("[data-dstep]")) {
      draft.durationDays = Math.min(365, Math.max(1, draft.durationDays + Number(e.target.closest("[data-dstep]").dataset.dstep)));
      return paint();
    }
    if (e.target.closest("[data-bstep]")) {
      draft.buyIn = Math.min(10000, Math.max(1, draft.buyIn + Number(e.target.closest("[data-bstep]").dataset.bstep)));
      return paint();
    }

    if (e.target.closest("[data-submit]") && draft.title.trim()) {
      if (!spend(draft.buyIn, draft.title.trim())) return toast(t().notEnough);
      const exercises = draft.mode === "combo" ? ["pushups", "squats"] : [draft.mode];
      state.challenges.unshift(challenge({
        title: draft.title.trim(),
        goals: exercises.map((exercise) => goal(exercise, draft.reps[exercise])),
        durationDays: draft.durationDays, buyIn: draft.buyIn,
        isPublic: draft.isPublic, missPolicy: draft.missPolicy,
        currentDay: 1, yesterdayDropouts: 0,
        participants: [{ id: uid(), name: state.profile.name, isMe: true, out: false, todayReps: 0 }],
      }));
      save();
      backdrop.remove();
      render();
    }
  });
}

// ============================ события ============================

app.addEventListener("click", (e) => {
  const hit = (selector) => e.target.closest(selector);

  if (hit("[data-lang]")) { state.lang = state.lang === "ru" ? "en" : "ru"; save(); return render(); }

  const currencyButton = hit("[data-currency] button");
  if (currencyButton) {
    state.currencyUSD = currencyButton.dataset.usd === "true";
    save();
    return render();
  }

  // Онбординг.
  if (hit("[data-back-step]")) { step--; return render(); }
  if (hit("[data-next]")) {
    if (step === LAST_STEP) {
      state.dailyGoal = dailyGoalFor(state.profile.level, state.profile.maxReps);
      state.onboarded = true;
      // Первый замер — точка отсчёта из онбординга.
      state.measurements = [{ date: dayKey(), weight: state.profile.weight, maxReps: state.profile.maxReps }];
      save();
    } else step++;
    return render();
  }
  const option = hit("[data-set]");
  if (option?.dataset.value !== undefined) {
    state.profile[option.dataset.set] = option.dataset.value;
    save();
    return render();
  }

  // Профиль: ± у числовых полей и сегменты пол/уровень.
  const prof = hit("[data-prof]");
  if (prof) {
    const [field, delta] = prof.dataset.prof.split(":");
    const [min, max] = PROF_LIMITS[field];
    state.profile[field] = Math.min(max, Math.max(min, state.profile[field] + Number(delta)));
    state.dailyGoal = dailyGoalFor(state.profile.level, state.profile.maxReps);
    save();
    return render();
  }
  const profSet = hit("[data-profset]");
  if (profSet) {
    const [field, value] = profSet.dataset.profset.split(":");
    state.profile[field] = value;
    state.dailyGoal = dailyGoalFor(state.profile.level, state.profile.maxReps);
    save();
    return render();
  }

  // ▶ на карточке и кнопки тренировки — раньше data-open: ▶ лежит внутри карточки.
  const sessionButton = hit("[data-session]");
  if (sessionButton) {
    const c = byId(sessionButton.dataset.session);
    return openSession({
      goals: c.goals.map((g) => ({ exercise: g.exercise, target: g.repsPerDay, start: todayOf(c, g.exercise) })),
      onDone: (counts) => { addReps(c, counts); render(); },
    });
  }

  // Список и детали.
  const open = hit("[data-open]");
  if (open) { detailId = open.dataset.open; return render(); }
  if (hit("[data-back]")) { detailId = null; return render(); }
  const tab = hit("[data-tab]");
  if (tab) { state.tab = tab.dataset.tab; detailId = null; save(); return render(); }
  if (hit("[data-create]")) return openCreate();
  if (hit("[data-reset]")) {
    if (confirm(t().resetConfirm)) { localStorage.removeItem(KEY); localStorage.removeItem(OLD_KEY); location.reload(); }
    return;
  }

  const shareButton = hit("[data-share]");
  if (shareButton) {
    const link = shareLink(byId(shareButton.dataset.share));
    navigator.clipboard?.writeText(link);
    return toast(t().linkCopied);
  }

  const joinButton = hit("[data-join]");
  if (joinButton) return openJoinSheet(byId(joinButton.dataset.join));
});

app.addEventListener("input", (e) => {
  if (e.target.matches("[data-name]")) {
    state.profile.name = e.target.value;
    const next = app.querySelector("[data-next]");
    next.toggleAttribute("disabled", !state.profile.name.trim());
    next.style.opacity = state.profile.name.trim() ? 1 : 0.4;
  }
  // Ручной ввод чисел в профиле: клампим, но не перерисовываем, пока печатает.
  if (e.target.matches("[data-prof-input]")) {
    const field = e.target.dataset.profInput;
    const [min, max] = PROF_LIMITS[field];
    state.profile[field] = Math.min(max, Math.max(min, Number(e.target.value) || min));
    state.dailyGoal = dailyGoalFor(state.profile.level, state.profile.maxReps);
    save();
  }
});

app.addEventListener("change", (e) => {
  const wheel = e.target.closest("select[data-set]");
  if (wheel) { state.profile[wheel.dataset.set] = Number(wheel.value); save(); }
});

importShared();
render();
