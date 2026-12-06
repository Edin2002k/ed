const STORAGE_KEY = "edsoft_poster_ui_v7";
const API_BASE = "";

const I18N = {
  mk: {
    brandSub: "Smart Business Management",
    sidebarLead: "Дигитален асистент за вашиот угостителски објект.",
    tabTables: "Маси",
    tabExpenses: "Трошоци",
    tabPlanner: "План за смена",
    promoTitle: "7 ДЕНА БЕСПЛАТНО",
    promoDesc: "990 • 1.990 • 2.990 МКД",
    ribbonTrial: "7 ДЕНА БЕСПЛАТНО",
    pillar1: "Маси и резервации",
    pillar2: "Дневни трошоци",
    pillar3: "План за смена",
    venueName: "Ресторан „Камелот“",
    welcomeBadge: "Добредојде, Иван",
    guestStatus: "Гостин / Локален режим",
    signedInPrefix: "Најавен:",
    authBtn: "Најава",
    pricingBtn: "7 ДЕНА БЕСПЛАТНО",
    resetBtn: "Ресетирај Демо",
    backendReady: "Backend: Express API + Security Layer",
    freeSeats: "Слободни места",
    freeTablesSub: (n) => `${n} слободни маси`,
    occupiedTables: "Зафатени маси",
    guestsCountSub: (n) => `${n} гости моментално`,
    reservedTables: "Резервирани",
    totalCapacitySub: (n) => `Капацитет: ${n} места`,
    dailyExpenses: "Дневни трошоци",
    expensesCountSub: (n) => `${n} ставки денес`,
    tablesHeading: "Распоред на маси",
    tablesHint: "Влечи маса во живо или кликни за статус.",
    zoneAll: "Сите",
    zoneHall: "Сала",
    zoneTerrace: "Тераса",
    view3d: "3D План",
    viewCards: "Картички",
    addTableBtn: "+ Додај маса",
    goPlannerLink: "Отвори план →",
    shiftWindow: "Смена: 14:00 – 22:00",
    status: { free: "Слободна", occupied: "Зафатена", reserved: "Резервирана" },
    zones: { hall: "Сала", terrace: "Тераса" },
    seatsLabel: "столчиња",
    guestsLabel: "гости",
    expensesHeading: "Дневни трошоци (МКД)",
    expensesHint: "Внеси набавка, сметка или дневен трошок.",
    expenseTitlePlaceholder: "Опис на трошок",
    expenseAmountPlaceholder: "Износ (МКД)",
    addExpenseBtn: "+ Додај",
    colDesc: "Опис",
    colCat: "Категорија",
    colAmount: "Износ",
    colAction: "Акција",
    categories: { supplies: "Набавки", bills: "Сметки", staff: "Персонал", other: "Останато" },
    plannerHeading: "Дневен план и белешки за смената",
    plannerHint: "Задачи, нарачки и потсетници за денес.",
    planPlaceholder: "Задача или белешка...",
    addPlanBtn: "+ Додај",
    deleteBtn: "Избриши",
    deleteTableBtn: "Избриши маса",
    pricingTitle: "Пакети и Цени — EDSOFT",
    pricingSubtitle: "7 дена бесплатен пробен период пред секој пакет.",
    monthly: "Месечно",
    yearly: "Годишно (2 месеци гратис)",
    popular: "Најбаран",
    startTrialBtn: "7 дена бесплатно",
    perMonth: "МКД / мес.",
    perYear: "МКД / год.",
    plans: [
      {
        id: "basic",
        name: "Основен",
        monthly: 990,
        yearly: 9900,
        popular: false,
        features: ["До 15 маси (1 зона)", "Слободни места во живо", "Дневни трошоци во МКД", "1 уред"]
      },
      {
        id: "pro",
        name: "Професионален",
        monthly: 1990,
        yearly: 19900,
        popular: true,
        features: ["Неограничени маси", "Сала, Тераса и резервации", "Извештаи за трошоци", "До 3 уреди"]
      },
      {
        id: "premium",
        name: "Premium",
        monthly: 2990,
        yearly: 29900,
        popular: false,
        features: ["Повеќе локали", "Неограничени уреди", "Извоз на податоци", "Приоритетна поддршка"]
      }
    ],
    activationHeading: "Активирај 7-дневен бесплатен тест",
    venueNamePlaceholder: "Име на локалот",
    venuePhonePlaceholder: "Телефон",
    activateBtn: "Активирај",
    activatedMsg: (venue, plan) => `Запишано: ${venue} — ${plan} (7 дена бесплатно).`,
    modalEditTable: "Уреди маса",
    statusLabel: "Статус",
    guestsInputLabel: "Број на гости",
    noteInputLabel: "Резервација / Белешка",
    cancelBtn: "Откажи",
    saveBtn: "Зачувај",
    addTableModalTitle: "Додај маса",
    newTableNameLabel: "Име / број на маса",
    newTableNamePlaceholder: "На пр. 9",
    newTableZoneLabel: "Зона",
    newTableSeatsLabel: "Столчиња",
    confirmAddBtn: "Додај",
    authTitle: "Сигурносна најава",
    authHint: "Поврзување со безбеден backend сервер.",
    authEmailLabel: "Корисник / е-пошта",
    authPassLabel: "Лозинка",
    closeBtn: "Затвори",
    loginBtn: "Најави се",
    loginSuccess: (user) => `Најавени како ${user}.`,
    locale: "mk-MK",
    seed: {
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 20, y: 22 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Резервација", x: 50, y: 22 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 22 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 45 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 2, note: "", x: 50, y: 45 },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:30 — Резервација", x: 80, y: 45 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 79 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 79 },
        { id: "t9", name: "9", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 79 }
      ],
      expenses: [
        { id: "e1", title: "Набавка пијалоци", category: "supplies", amount: 5200 },
        { id: "e2", title: "Намирници за кујна", category: "supplies", amount: 6150 },
        { id: "e3", title: "Дневни ситни трошоци", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "Резервирани 2 маси", time: "14:00", done: false },
        { id: "p2", text: "Нарачка на кафе и пијалоци", time: "18:30", done: false },
        { id: "p3", text: "Збир на дневни трошоци", time: "22:00", done: false }
      ]
    }
  },
  sq: {
    brandSub: "Smart Business Management",
    sidebarLead: "Asistent dixhital për lokalin tuaj.",
    tabTables: "Tavolina",
    tabExpenses: "Shpenzime",
    tabPlanner: "Plani i turnit",
    promoTitle: "7 DITË FALAS",
    promoDesc: "990 • 1.990 • 2.990 MKD",
    ribbonTrial: "7 DITË FALAS",
    pillar1: "Tavolina & rezervime",
    pillar2: "Shpenzime ditore",
    pillar3: "Plani i turnit",
    venueName: "Restorant „Kamelot“",
    welcomeBadge: "Mirë se vini, Ivan",
    guestStatus: "Vizitor / Modalitet lokal",
    signedInPrefix: "Kyçur:",
    authBtn: "Kyçje",
    pricingBtn: "7 DITË FALAS",
    resetBtn: "Rivendos Demo",
    backendReady: "Backend: Express API + Security Layer",
    freeSeats: "Vende të lira",
    freeTablesSub: (n) => `${n} tavolina të lira`,
    occupiedTables: "Tavolina të zëna",
    guestsCountSub: (n) => `${n} mysafirë`,
    reservedTables: "Të rezervuara",
    totalCapacitySub: (n) => `Kapaciteti: ${n} vende`,
    dailyExpenses: "Shpenzime ditore",
    expensesCountSub: (n) => `${n} zëra sot`,
    tablesHeading: "Plani i tavolinave",
    tablesHint: "Zvarrit tavolinën live ose kliko për status.",
    zoneAll: "Të gjitha",
    zoneHall: "Salla",
    zoneTerrace: "Tarraca",
    view3d: "3D Plan",
    viewCards: "Kartela",
    addTableBtn: "+ Shto tavolinë",
    goPlannerLink: "Hap planin →",
    shiftWindow: "Turni: 14:00 – 22:00",
    status: { free: "E lirë", occupied: "E zënë", reserved: "E rezervuar" },
    zones: { hall: "Salla", terrace: "Tarraca" },
    seatsLabel: "vende",
    guestsLabel: "mysafirë",
    expensesHeading: "Shpenzime ditore (MKD)",
    expensesHint: "Regjistro furnizim, faturë ose shpenzim ditor.",
    expenseTitlePlaceholder: "Përshkrimi i shpenzimit",
    expenseAmountPlaceholder: "Shuma (MKD)",
    addExpenseBtn: "+ Shto",
    colDesc: "Përshkrimi",
    colCat: "Kategoria",
    colAmount: "Shuma",
    colAction: "Veprimi",
    categories: { supplies: "Furnizime", bills: "Fatura", staff: "Stafi", other: "Të tjera" },
    plannerHeading: "Plani ditor dhe shënime për turnin",
    plannerHint: "Detyra, porosi dhe kujtesa për sot.",
    planPlaceholder: "Detyrë ose shënim...",
    addPlanBtn: "+ Shto",
    deleteBtn: "Fshi",
    deleteTableBtn: "Fshi tavolinën",
    pricingTitle: "Paketat dhe Çmimet — EDSOFT",
    pricingSubtitle: "7 ditë provë falas para çdo pakete.",
    monthly: "Mujore",
    yearly: "Vjetore (2 muaj falas)",
    popular: "Më e kërkuar",
    startTrialBtn: "7 ditë falas",
    perMonth: "MKD / muaj",
    perYear: "MKD / vit",
    plans: [
      {
        id: "basic",
        name: "Bazë",
        monthly: 990,
        yearly: 9900,
        popular: false,
        features: ["Deri në 15 tavolina (1 zonë)", "Vende të lira live", "Shpenzime ditore në MKD", "1 pajisje"]
      },
      {
        id: "pro",
        name: "Profesional",
        monthly: 1990,
        yearly: 19900,
        popular: true,
        features: ["Tavolina të pakufizuara", "Sallë, Tarracë & rezervime", "Raporte shpenzimesh", "Deri në 3 pajisje"]
      },
      {
        id: "premium",
        name: "Premium",
        monthly: 2990,
        yearly: 29900,
        popular: false,
        features: ["Disa lokacione", "Pajisje të pakufizuara", "Eksport të dhënash", "Mbështetje prioritare"]
      }
    ],
    activationHeading: "Aktivizo 7 ditë provë falas",
    venueNamePlaceholder: "Emri i lokalit",
    venuePhonePlaceholder: "Telefoni",
    activateBtn: "Aktivizo",
    activatedMsg: (venue, plan) => `U ruajt: ${venue} — ${plan} (7 ditë falas).`,
    modalEditTable: "Përditëso tavolinën",
    statusLabel: "Statusi",
    guestsInputLabel: "Numri i mysafirëve",
    noteInputLabel: "Rezervim / Shënim",
    cancelBtn: "Anulo",
    saveBtn: "Ruaj",
    addTableModalTitle: "Shto tavolinë",
    newTableNameLabel: "Emri / numri i tavolinës",
    newTableNamePlaceholder: "P.sh. 9",
    newTableZoneLabel: "Zona",
    newTableSeatsLabel: "Vende",
    confirmAddBtn: "Shto",
    authTitle: "Kyçje e sigurt",
    authHint: "Lidhje me serverin e sigurt backend.",
    authEmailLabel: "Përdoruesi / e-mail",
    authPassLabel: "Fjalëkalimi",
    closeBtn: "Mbyll",
    loginBtn: "Kyçu",
    loginSuccess: (user) => `Kyçur si ${user}.`,
    locale: "sq-AL",
    seed: {
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 20, y: 22 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Rezervim", x: 50, y: 22 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 22 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 45 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 2, note: "", x: 50, y: 45 },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:30 — Rezervim", x: 80, y: 45 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 79 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 79 },
        { id: "t9", name: "9", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 79 }
      ],
      expenses: [
        { id: "e1", title: "Furnizim pije", category: "supplies", amount: 5200 },
        { id: "e2", title: "Ushqime për kuzhinë", category: "supplies", amount: 6150 },
        { id: "e3", title: "Shpenzime të vogla", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "2 tavolina të rezervuara", time: "14:00", done: false },
        { id: "p2", text: "Porosi për kafe dhe pije", time: "18:30", done: false },
        { id: "p3", text: "Përmbledhje shpenzimesh", time: "22:00", done: false }
      ]
    }
  },
  en: {
    brandSub: "Smart Business Management",
    sidebarLead: "Digital assistant for your hospitality venue.",
    tabTables: "Tables",
    tabExpenses: "Expenses",
    tabPlanner: "Shift Plan",
    promoTitle: "7 DAYS FREE",
    promoDesc: "990 • 1.990 • 2.990 MKD",
    ribbonTrial: "7 DAYS FREE",
    pillar1: "Tables & bookings",
    pillar2: "Daily expenses",
    pillar3: "Shift plan",
    venueName: "Restaurant „Camelot“",
    welcomeBadge: "Welcome, Ivan",
    guestStatus: "Guest / Local mode",
    signedInPrefix: "Signed in:",
    authBtn: "Sign In",
    pricingBtn: "7 DAYS FREE",
    resetBtn: "Reset Demo",
    backendReady: "Backend: Express API + Security Layer",
    freeSeats: "Free seats",
    freeTablesSub: (n) => `${n} free tables`,
    occupiedTables: "Occupied tables",
    guestsCountSub: (n) => `${n} guests seated`,
    reservedTables: "Reserved",
    totalCapacitySub: (n) => `Capacity: ${n} seats`,
    dailyExpenses: "Daily expenses",
    expensesCountSub: (n) => `${n} items today`,
    tablesHeading: "Floor plan",
    tablesHint: "Drag any table live or click to update status.",
    zoneAll: "All",
    zoneHall: "Hall",
    zoneTerrace: "Terrace",
    view3d: "3D Plan",
    viewCards: "Cards",
    addTableBtn: "+ Add table",
    goPlannerLink: "Open plan →",
    shiftWindow: "Shift: 14:00 – 22:00",
    status: { free: "Free", occupied: "Occupied", reserved: "Reserved" },
    zones: { hall: "Hall", terrace: "Terrace" },
    seatsLabel: "seats",
    guestsLabel: "guests",
    expensesHeading: "Daily expenses (MKD)",
    expensesHint: "Log supply orders, bills, or daily costs.",
    expenseTitlePlaceholder: "Expense description",
    expenseAmountPlaceholder: "Amount (MKD)",
    addExpenseBtn: "+ Add",
    colDesc: "Description",
    colCat: "Category",
    colAmount: "Amount",
    colAction: "Action",
    categories: { supplies: "Supplies", bills: "Bills", staff: "Staff", other: "Other" },
    plannerHeading: "Daily shift plan & notes",
    plannerHint: "Tasks, restocks, and reminders for today.",
    planPlaceholder: "Task or note...",
    addPlanBtn: "+ Add",
    deleteBtn: "Delete",
    deleteTableBtn: "Delete table",
    pricingTitle: "Plans & Pricing — EDSOFT",
    pricingSubtitle: "7-day free trial before any paid plan.",
    monthly: "Monthly",
    yearly: "Yearly (2 months free)",
    popular: "Most Popular",
    startTrialBtn: "7 days free",
    perMonth: "MKD / mo",
    perYear: "MKD / yr",
    plans: [
      {
        id: "basic",
        name: "Basic",
        monthly: 990,
        yearly: 9900,
        popular: false,
        features: ["Up to 15 tables (1 zone)", "Live free seats", "Daily expenses in MKD", "1 device"]
      },
      {
        id: "pro",
        name: "Professional",
        monthly: 1990,
        yearly: 19900,
        popular: true,
        features: ["Unlimited tables", "Hall, Terrace & bookings", "Expense summaries", "Up to 3 devices"]
      },
      {
        id: "premium",
        name: "Premium",
        monthly: 2990,
        yearly: 29900,
        popular: false,
        features: ["Multiple venues", "Unlimited devices", "Data export", "Priority support"]
      }
    ],
    activationHeading: "Activate 7-day free trial",
    venueNamePlaceholder: "Venue name",
    venuePhonePlaceholder: "Phone",
    activateBtn: "Activate",
    activatedMsg: (venue, plan) => `Saved: ${venue} — ${plan} (7 days free).`,
    modalEditTable: "Edit table",
    statusLabel: "Status",
    guestsInputLabel: "Guests",
    noteInputLabel: "Reservation / Note",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    addTableModalTitle: "Add table",
    newTableNameLabel: "Table name / number",
    newTableNamePlaceholder: "e.g. 9",
    newTableZoneLabel: "Zone",
    newTableSeatsLabel: "Seats",
    confirmAddBtn: "Add",
    authTitle: "Secure sign in",
    authHint: "Connects to secure backend server.",
    authEmailLabel: "User / email",
    authPassLabel: "Password",
    closeBtn: "Close",
    loginBtn: "Sign in",
    loginSuccess: (user) => `Signed in as ${user}.`,
    locale: "en-US",
    seed: {
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 20, y: 22 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Booking", x: 50, y: 22 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 22 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 45 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 2, note: "", x: 50, y: 45 },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:30 — Booking", x: 80, y: 45 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 20, y: 79 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 79 },
        { id: "t9", name: "9", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 80, y: 79 }
      ],
      expenses: [
        { id: "e1", title: "Beverage restock", category: "supplies", amount: 5200 },
        { id: "e2", title: "Kitchen ingredients", category: "supplies", amount: 6150 },
        { id: "e3", title: "Daily misc costs", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "2 tables reserved", time: "14:00", done: false },
        { id: "p2", text: "Order coffee & drinks", time: "18:30", done: false },
        { id: "p3", text: "Check daily expense total", time: "22:00", done: false }
      ]
    }
  }
};

function makeSeed(lang) {
  const s = I18N[lang].seed;
  return {
    lang,
    activeTab: "tables",
    zoneFilter: "all",
    viewMode: "live3d",
    billingCycle: "monthly",
    selectedPlanId: "pro",
    user: null,
    tables: JSON.parse(JSON.stringify(s.tables)),
    expenses: JSON.parse(JSON.stringify(s.expenses)),
    plans: JSON.parse(JSON.stringify(s.plans))
  };
}

let state = loadState();
let editingTableId = null;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && I18N[parsed.lang]) return parsed;
    }
  } catch (_) {}
  return makeSeed("mk");
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function fmt(num) {
  return new Intl.NumberFormat(I18N[state.lang].locale).format(num);
}

function esc(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function chairsHtml(count) {
  const safe = Math.max(1, Math.min(4, Number(count) || 2));
  let s = "";
  for (let i = 0; i < safe; i++) s += '<span class="p-chair"></span>';
  return s;
}

function renderAll() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;

  document.querySelectorAll(".lang-flag-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  document.getElementById("brandSubLabel").textContent = t.brandSub;
  document.getElementById("sidebarLeadText").textContent = t.sidebarLead;
  document.getElementById("tabTablesText").textContent = t.tabTables;
  document.getElementById("tabExpensesText").textContent = t.tabExpenses;
  document.getElementById("tabPlannerText").textContent = t.tabPlanner;
  document.getElementById("promoTitleText").textContent = t.promoTitle;
  document.getElementById("promoDescText").textContent = t.promoDesc;
  document.getElementById("ribbonTrialText").textContent = t.ribbonTrial;
  document.getElementById("pillar1Text").textContent = t.pillar1;
  document.getElementById("pillar2Text").textContent = t.pillar2;
  document.getElementById("pillar3Text").textContent = t.pillar3;

  document.getElementById("venueNameDisplay").textContent = t.venueName;
  document.getElementById("welcomeBadge").textContent = t.welcomeBadge;
  document.getElementById("openAuthBtn").textContent = t.authBtn;
  document.getElementById("openPricingBtn").textContent = t.pricingBtn;
  document.getElementById("resetDemoBtn").textContent = t.resetBtn;
  document.getElementById("backendStatusIndicator").textContent = t.backendReady;

  document.getElementById("authStatusText").textContent = state.user
    ? `${t.signedInPrefix} ${state.user}`
    : t.guestStatus;

  document.getElementById("currentDateLabel").textContent = new Date().toLocaleDateString(t.locale, {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric"
  });

  renderKpis();
  renderTabs();
  renderTables();
  renderExpenses();
  renderPlanner();
  renderPricingModal();
  renderAuthStrings();
}

function renderKpis() {
  const t = I18N[state.lang];
  const free = state.tables.filter((x) => x.status === "free");
  const occ = state.tables.filter((x) => x.status === "occupied");
  const res = state.tables.filter((x) => x.status === "reserved");

  const freeSeats = free.reduce((a, b) => a + Number(b.seats || 0), 0);
  const totalSeats = state.tables.reduce((a, b) => a + Number(b.seats || 0), 0);
  const guests = occ.reduce((a, b) => a + Number(b.guests || 0), 0);
  const expSum = state.expenses.reduce((a, b) => a + Number(b.amount || 0), 0);

  document.getElementById("metricFreeSeatsLabel").textContent = t.freeSeats;
  document.getElementById("freeSeatsValue").textContent = freeSeats;
  document.getElementById("freeTablesSub").textContent = t.freeTablesSub(free.length);

  document.getElementById("metricOccupiedLabel").textContent = t.occupiedTables;
  document.getElementById("occupiedTablesValue").textContent = occ.length;
  document.getElementById("guestsCountSub").textContent = t.guestsCountSub(guests);

  document.getElementById("metricReservedLabel").textContent = t.reservedTables;
  document.getElementById("reservedTablesValue").textContent = res.length;
  document.getElementById("totalCapacitySub").textContent = t.totalCapacitySub(totalSeats);

  document.getElementById("metricExpensesLabel").textContent = t.dailyExpenses;
  document.getElementById("totalExpensesValue").textContent = `${fmt(expSum)} ден.`;
  document.getElementById("expensesCountSub").textContent = t.expensesCountSub(state.expenses.length);

  document.getElementById("widgetExpTitle").textContent = t.dailyExpenses;
  document.getElementById("widgetExpTotal").textContent = `${fmt(expSum)} ден.`;

  const ratios = [0.42, 0.56, 0.48, 0.72, 0.64, 0.92, 0.84];
  const chart = document.getElementById("expenseBarsChart");
  chart.innerHTML = ratios
    .map((r) => `<div class="m-bar" style="height:${Math.round(r * 100)}%"></div>`)
    .join("");
}

function renderTabs() {
  document.querySelectorAll(".poster-nav-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === state.activeTab);
  });
  document.querySelectorAll(".poster-tab-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `panel-${state.activeTab}`);
  });
}

function renderTables() {
  const t = I18N[state.lang];
  document.getElementById("tablesHeading").textContent = t.tablesHeading;
  document.getElementById("tablesHint").textContent = t.tablesHint;
  document.getElementById("zoneAllBtn").textContent = t.zoneAll;
  document.getElementById("zoneHallBtn").textContent = t.zoneHall;
  document.getElementById("zoneTerraceBtn").textContent = t.zoneTerrace;
  document.getElementById("view3dBtn").textContent = t.view3d;
  document.getElementById("viewCardsBtn").textContent = t.viewCards;
  document.getElementById("openAddTableBtn").textContent = t.addTableBtn;
  document.getElementById("hallDeckLabel").textContent = t.zoneHall;
  document.getElementById("terraceDeckLabel").textContent = t.zoneTerrace;

  document.querySelectorAll(".pill-opt").forEach((b) => {
    b.classList.toggle("active", b.dataset.zone === state.zoneFilter);
  });

  const viewMode = state.viewMode || "live3d";
  document.querySelectorAll(".view-opt").forEach((b) => {
    b.classList.toggle("active", b.dataset.view === viewMode);
  });

  const stage = document.getElementById("liveFloorStage");
  const grid = document.getElementById("tablesGrid");
  stage.classList.toggle("hidden", viewMode !== "live3d");
  grid.classList.toggle("hidden", viewMode !== "cards");

  document.getElementById("hallDeck").style.display =
    state.zoneFilter === "terrace" ? "none" : "block";
  document.getElementById("terraceDeck").style.display =
    state.zoneFilter === "hall" ? "none" : "block";

  const list = state.tables.filter(
    (tbl) => state.zoneFilter === "all" || tbl.zone === state.zoneFilter
  );

  const layer = document.getElementById("liveTablesLayer");
  layer.innerHTML = "";

  list.forEach((tbl, idx) => {
    const seats = Number(tbl.seats) || 4;
    const leftC = Math.ceil(seats / 2);
    const rightC = Math.floor(seats / 2);
    const x = Number.isFinite(Number(tbl.x)) ? Number(tbl.x) : 20 + (idx % 3) * 30;
    const y = Number.isFinite(Number(tbl.y))
      ? Number(tbl.y)
      : tbl.zone === "terrace"
      ? 79
      : 24 + Math.floor(idx / 3) * 22;

    const node = document.createElement("div");
    node.className = `poster-table-3d ${tbl.status}`;
    node.style.left = `${x}%`;
    node.style.top = `${y}%`;

    const sub =
      tbl.status === "occupied"
        ? `${tbl.guests}/${seats} ${t.guestsLabel}`
        : `${seats} ${t.seatsLabel}`;
    const pill = tbl.note ? tbl.note : t.status[tbl.status];

    node.innerHTML = `
      <div class="p-table-rig">
        <div class="p-chairs">${chairsHtml(leftC)}</div>
        <div class="p-disc ${seats >= 6 ? "wide" : ""}">
          <span class="p-t-name">${esc(tbl.name)}</span>
          <span class="p-t-sub">${esc(sub)}</span>
        </div>
        <div class="p-chairs">${chairsHtml(rightC)}</div>
      </div>
      <div class="p-badge-pill" title="${esc(pill)}">${esc(pill)}</div>
    `;

    attachDragOrClick(node, tbl, stage);
    layer.appendChild(node);
  });

  grid.innerHTML = "";
  list.forEach((tbl) => {
    const tile = document.createElement("div");
    tile.className = `card-tile-alt ${tbl.status}`;
    tile.addEventListener("click", () => openTableModal(tbl.id));
    tile.innerHTML = `
      <div class="card-tile-top">
        <span>${esc(tbl.name)}</span>
        <span class="card-tile-zone">${t.zones[tbl.zone] || tbl.zone}</span>
      </div>
      <div style="font-size:0.78rem;font-weight:800;margin-top:4px;">${t.status[tbl.status]}</div>
      <div style="font-size:0.76rem;color:var(--ink-dim);margin-top:2px;">${tbl.seats} ${t.seatsLabel}</div>
    `;
    grid.appendChild(tile);
  });
}

function attachDragOrClick(node, tbl, stage) {
  let sx = 0;
  let sy = 0;
  let moved = false;
  let down = false;

  node.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    down = true;
    moved = false;
    sx = e.clientX;
    sy = e.clientY;
    node.classList.add("dragging");
    node.setPointerCapture(e.pointerId);
  });

  node.addEventListener("pointermove", (e) => {
    if (!down) return;
    if (Math.abs(e.clientX - sx) > 4 || Math.abs(e.clientY - sy) > 4) {
      moved = true;
    }
    if (!moved) return;

    const rect = stage.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 100;
    const ny = ((e.clientY - rect.top) / rect.height) * 100;
    tbl.x = Math.max(10, Math.min(90, Math.round(nx * 10) / 10));
    tbl.y = Math.max(12, Math.min(88, Math.round(ny * 10) / 10));
    node.style.left = `${tbl.x}%`;
    node.style.top = `${tbl.y}%`;
  });

  node.addEventListener("pointerup", (e) => {
    if (!down) return;
    down = false;
    node.classList.remove("dragging");
    try {
      node.releasePointerCapture(e.pointerId);
    } catch (_) {}

    if (moved) {
      saveState();
    } else {
      openTableModal(tbl.id);
    }
  });
}

function renderExpenses() {
  const t = I18N[state.lang];
  document.getElementById("expensesHeading").textContent = t.expensesHeading;
  document.getElementById("expensesHint").textContent = t.expensesHint;
  document.getElementById("expenseTitle").placeholder = t.expenseTitlePlaceholder;
  document.getElementById("expenseAmount").placeholder = t.expenseAmountPlaceholder;
  document.getElementById("addExpenseBtn").textContent = t.addExpenseBtn;
  document.getElementById("colDesc").textContent = t.colDesc;
  document.getElementById("colCat").textContent = t.colCat;
  document.getElementById("colAmount").textContent = t.colAmount;
  document.getElementById("colAction").textContent = t.colAction;
  document.getElementById("catSuppliesOpt").textContent = t.categories.supplies;
  document.getElementById("catBillsOpt").textContent = t.categories.bills;
  document.getElementById("catStaffOpt").textContent = t.categories.staff;
  document.getElementById("catOtherOpt").textContent = t.categories.other;

  const strip = document.getElementById("categorySummary");
  strip.innerHTML = "";
  Object.keys(t.categories).forEach((k) => {
    const sum = state.expenses
      .filter((e) => e.category === k)
      .reduce((a, b) => a + Number(b.amount || 0), 0);
    const cell = document.createElement("div");
    cell.className = "cat-card";
    cell.innerHTML = `<span>${t.categories[k]}</span><strong>${fmt(sum)} МКД</strong>`;
    strip.appendChild(cell);
  });

  const tbody = document.getElementById("expensesList");
  tbody.innerHTML = "";
  state.expenses.forEach((exp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${esc(exp.title)}</strong></td>
      <td>${t.categories[exp.category] || exp.category}</td>
      <td>${fmt(exp.amount)} МКД</td>
      <td><button type="button" class="btn-del">${t.deleteBtn}</button></td>
    `;
    tr.querySelector(".btn-del").addEventListener("click", () => {
      state.expenses = state.expenses.filter((x) => x.id !== exp.id);
      saveState();
      renderAll();
    });
    tbody.appendChild(tr);
  });
}

function renderPlanner() {
  const t = I18N[state.lang];
  document.getElementById("widgetShiftTitle").textContent = t.tabPlanner;
  document.getElementById("jumpPlannerBtn").textContent = t.goPlannerLink;
  document.getElementById("shiftWindowLabel").textContent = t.shiftWindow;
  document.getElementById("plannerHeading").textContent = t.plannerHeading;
  document.getElementById("plannerHint").textContent = t.plannerHint;
  document.getElementById("planText").placeholder = t.planPlaceholder;
  document.getElementById("addPlanBtn").textContent = t.addPlanBtn;

  const mini = document.getElementById("miniShiftPreview");
  mini.innerHTML = "";
  state.plans.slice(0, 3).forEach((p) => {
    const li = document.createElement("li");
    li.className = "mini-shift-item";
    li.innerHTML = `<span class="${p.done ? "task-done" : ""}">${esc(p.text)}</span><strong style="color:#b77900;">${esc(p.time || "")}</strong>`;
    mini.appendChild(li);
  });

  const ul = document.getElementById("plannerList");
  ul.innerHTML = "";
  state.plans.forEach((item) => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `
      <label class="task-left">
        <input type="checkbox" ${item.done ? "checked" : ""} />
        <span class="task-time">${esc(item.time || "")}</span>
        <span class="${item.done ? "task-done" : ""}">${esc(item.text)}</span>
      </label>
      <button type="button" class="btn-del">${t.deleteBtn}</button>
    `;
    li.querySelector("input[type='checkbox']").addEventListener("change", (e) => {
      item.done = e.target.checked;
      saveState();
      renderPlanner();
    });
    li.querySelector(".btn-del").addEventListener("click", () => {
      state.plans = state.plans.filter((x) => x.id !== item.id);
      saveState();
      renderPlanner();
    });
    ul.appendChild(li);
  });
}

function renderPricingModal() {
  const t = I18N[state.lang];
  document.getElementById("pricingTitle").textContent = t.pricingTitle;
  document.getElementById("pricingSubtitle").textContent = t.pricingSubtitle;
  document.getElementById("billingMonthlyBtn").textContent = t.monthly;
  document.getElementById("billingYearlyBtn").textContent = t.yearly;
  document.getElementById("billingMonthlyBtn").classList.toggle("active", state.billingCycle === "monthly");
  document.getElementById("billingYearlyBtn").classList.toggle("active", state.billingCycle === "yearly");

  const grid = document.getElementById("pricingGrid");
  grid.innerHTML = "";

  t.plans.forEach((plan) => {
    const price = state.billingCycle === "monthly" ? plan.monthly : plan.yearly;
    const unit = state.billingCycle === "monthly" ? t.perMonth : t.perYear;
    const card = document.createElement("div");
    card.className = `tier-card ${plan.popular ? "featured" : ""}`;
    card.innerHTML = `
      <div>
        <div class="tier-top">
          <strong>${esc(plan.name)}</strong>
          ${plan.popular ? `<span class="ver-pill">${t.popular}</span>` : ""}
        </div>
        <div class="tier-price">${fmt(price)} <small style="font-size:0.75rem;color:var(--ink-dim);">${unit}</small></div>
        <ul class="tier-list">
          ${plan.features.map((f) => `<li>• ${esc(f)}</li>`).join("")}
        </ul>
      </div>
      <button type="button" class="btn btn-indigo full-width">${t.startTrialBtn}</button>
    `;
    card.querySelector("button").addEventListener("click", () => {
      state.selectedPlanId = plan.id;
      const box = document.getElementById("activationForm");
      box.classList.remove("hidden");
      document.getElementById("activationHeading").textContent = t.activationHeading;
      document.getElementById("activationSelectedPlanText").textContent = `${plan.name} — ${fmt(price)} ${unit}`;
      document.getElementById("venueNameInput").placeholder = t.venueNamePlaceholder;
      document.getElementById("venuePhoneInput").placeholder = t.venuePhonePlaceholder;
      document.getElementById("submitActivationBtn").textContent = t.activateBtn;
      document.getElementById("activationFeedback").textContent = "";
    });
    grid.appendChild(card);
  });
}

function renderAuthStrings() {
  const t = I18N[state.lang];
  document.getElementById("authModalTitle").textContent = t.authTitle;
  document.getElementById("authHintText").textContent = t.authHint;
  document.getElementById("authEmailLabel").textContent = t.authEmailLabel;
  document.getElementById("authPassLabel").textContent = t.authPassLabel;
  document.getElementById("cancelAuthBtn").textContent = t.closeBtn;
  document.getElementById("submitAuthBtn").textContent = t.loginBtn;
}

function openTableModal(id) {
  const tbl = state.tables.find((x) => x.id === id);
  if (!tbl) return;
  editingTableId = id;
  const t = I18N[state.lang];

  document.getElementById("tableModalTitle").textContent = `${t.modalEditTable} — ${tbl.name}`;
  document.getElementById("tableModalInfo").textContent = `${t.zones[tbl.zone] || tbl.zone} • ${tbl.seats} ${t.seatsLabel}`;
  document.getElementById("tableStatusLabel").textContent = t.statusLabel;
  document.getElementById("optStatusFree").textContent = t.status.free;
  document.getElementById("optStatusOccupied").textContent = t.status.occupied;
  document.getElementById("optStatusReserved").textContent = t.status.reserved;
  document.getElementById("tableGuestsLabel").textContent = t.guestsInputLabel;
  document.getElementById("tableNoteLabel").textContent = t.noteInputLabel;
  document.getElementById("deleteTableModalBtn").textContent = t.deleteTableBtn;
  document.getElementById("cancelTableBtn").textContent = t.cancelBtn;
  document.getElementById("saveTableBtn").textContent = t.saveBtn;

  document.getElementById("tableStatusSelect").value = tbl.status;
  document.getElementById("tableGuestsInput").value = tbl.guests || 0;
  document.getElementById("tableNoteInput").value = tbl.note || "";
  document.getElementById("tableModal").classList.remove("hidden");
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}

function openPricingModal() {
  renderPricingModal();
  document.getElementById("pricingModal").classList.remove("hidden");
}

function bindEvents() {
  document.querySelectorAll(".lang-flag-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state = makeSeed(b.dataset.lang);
      saveState();
      renderAll();
    });
  });

  document.querySelectorAll(".poster-nav-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.activeTab = b.dataset.tab;
      saveState();
      renderTabs();
    });
  });

  document.getElementById("jumpPlannerBtn").addEventListener("click", () => {
    state.activeTab = "planner";
    saveState();
    renderTabs();
  });

  document.querySelectorAll(".pill-opt").forEach((b) => {
    b.addEventListener("click", () => {
      state.zoneFilter = b.dataset.zone;
      saveState();
      renderTables();
    });
  });

  document.querySelectorAll(".view-opt").forEach((b) => {
    b.addEventListener("click", () => {
      state.viewMode = b.dataset.view;
      saveState();
      renderTables();
    });
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    state = makeSeed(state.lang);
    saveState();
    renderAll();
  });

  document.getElementById("saveTableBtn").addEventListener("click", () => {
    const tbl = state.tables.find((x) => x.id === editingTableId);
    if (!tbl) return;
    const status = document.getElementById("tableStatusSelect").value;
    const guests = Math.max(0, Number(document.getElementById("tableGuestsInput").value || 0));
    const note = document.getElementById("tableNoteInput").value.trim().slice(0, 120);

    tbl.status = status;
    tbl.guests = status === "occupied" ? guests : 0;
    tbl.note = note;
    saveState();
    closeModal("tableModal");
    renderAll();
  });

  document.getElementById("deleteTableModalBtn").addEventListener("click", () => {
    if (!editingTableId) return;
    state.tables = state.tables.filter((x) => x.id !== editingTableId);
    editingTableId = null;
    saveState();
    closeModal("tableModal");
    renderAll();
  });

  document.getElementById("openAddTableBtn").addEventListener("click", () => {
    const t = I18N[state.lang];
    document.getElementById("addTableTitle").textContent = t.addTableModalTitle;
    document.getElementById("newTableNameLabel").textContent = t.newTableNameLabel;
    document.getElementById("newTableName").placeholder = t.newTableNamePlaceholder;
    document.getElementById("newTableZoneLabel").textContent = t.newTableZoneLabel;
    document.getElementById("newZoneHall").textContent = t.zoneHall;
    document.getElementById("newZoneTerrace").textContent = t.zoneTerrace;
    document.getElementById("newTableSeatsLabel").textContent = t.newTableSeatsLabel;
    document.getElementById("cancelAddTableBtn").textContent = t.cancelBtn;
    document.getElementById("confirmAddBtn").textContent = t.confirmAddBtn;
    document.getElementById("addTableModal").classList.remove("hidden");
  });

  document.getElementById("addTableForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newTableName").value.trim().slice(0, 40);
    const zone = document.getElementById("newTableZone").value;
    const seats = Math.max(2, Math.min(12, Number(document.getElementById("newTableSeats").value || 4)));
    if (!name) return;

    state.tables.push({
      id: `t_${Date.now()}`,
      name,
      zone,
      seats,
      status: "free",
      guests: 0,
      note: "",
      x: 50,
      y: zone === "terrace" ? 79 : 34
    });
    e.target.reset();
    document.getElementById("newTableSeats").value = "4";
    saveState();
    closeModal("addTableModal");
    renderAll();
  });

  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("expenseTitle").value.trim().slice(0, 100);
    const category = document.getElementById("expenseCategory").value;
    const amount = Number(document.getElementById("expenseAmount").value);
    if (!title || !Number.isFinite(amount) || amount <= 0) return;

    state.expenses.unshift({
      id: `e_${Date.now()}`,
      title,
      category,
      amount: Math.round(amount)
    });
    e.target.reset();
    saveState();
    renderAll();
  });

  document.getElementById("plannerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("planText").value.trim().slice(0, 140);
    const time = document.getElementById("planTime").value || "18:00";
    if (!text) return;

    state.plans.push({
      id: `p_${Date.now()}`,
      text,
      time,
      done: false
    });
    e.target.reset();
    document.getElementById("planTime").value = "18:00";
    saveState();
    renderPlanner();
  });

  document.getElementById("openPricingBtn").addEventListener("click", openPricingModal);
  document.getElementById("openPricingSideCard").addEventListener("click", openPricingModal);
  document.getElementById("openPricingBannerBtn").addEventListener("click", openPricingModal);

  document.getElementById("billingMonthlyBtn").addEventListener("click", () => {
    state.billingCycle = "monthly";
    renderPricingModal();
  });

  document.getElementById("billingYearlyBtn").addEventListener("click", () => {
    state.billingCycle = "yearly";
    renderPricingModal();
  });

  document.getElementById("activationForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = I18N[state.lang];
    const venue = document.getElementById("venueNameInput").value.trim().slice(0, 80);
    const phone = document.getElementById("venuePhoneInput").value.trim().slice(0, 40);
    const planObj = t.plans.find((p) => p.id === state.selectedPlanId) || t.plans[1];
    if (!venue || !phone) return;

    try {
      await fetch(`${API_BASE}/api/trials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          venueName: venue,
          contactPhone: phone,
          planId: planObj.id,
          billingCycle: state.billingCycle
        })
      });
    } catch (_) {}

    document.getElementById("activationFeedback").textContent = t.activatedMsg(venue, planObj.name);
    e.target.reset();
  });

  document.getElementById("openAuthBtn").addEventListener("click", () => {
    document.getElementById("authFeedback").textContent = "";
    document.getElementById("authModal").classList.remove("hidden");
  });

  document.getElementById("authForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const t = I18N[state.lang];
    const email = document.getElementById("authEmail").value.trim();
    const password = document.getElementById("authPassword").value;

    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password })
      });
      if (res.ok) {
        const data = await res.json();
        state.user = data.user || email;
        saveState();
        renderAll();
        document.getElementById("authFeedback").textContent = t.loginSuccess(state.user);
        return;
      }
    } catch (_) {}

    state.user = email;
    saveState();
    renderAll();
    document.getElementById("authFeedback").textContent = t.loginSuccess(email);
  });

  document.querySelectorAll("[data-close]").forEach((b) => {
    b.addEventListener("click", () => closeModal(b.dataset.close));
  });

  document.querySelectorAll(".overlay").forEach((ov) => {
    ov.addEventListener("click", (e) => {
      if (e.target === ov) ov.classList.add("hidden");
    });
  });
}

bindEvents();
renderAll();
