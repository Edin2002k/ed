const STORAGE_KEY = "edsoft_3d_workspace_v2";
const API_BASE = "";

const I18N = {
  mk: {
    trialBadge: "7 дена бесплатен тест",
    tabTables: "Маси и Слободни Места",
    tabExpenses: "Дневни Трошоци",
    tabPlanner: "Дневен План",
    guestStatus: "Гостин / Локален режим",
    signedInPrefix: "Најавен:",
    authBtn: "Најава / Активација",
    pricingBtn: "Пакети и Цени",
    mainHeading: "Дневен преглед на локалот",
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
    tablesHeading: "Распоред на маси (3D одозгора)",
    tablesHint: "Клик на маса = статус • ← ↑ ↓ → = поместување • × = бришење.",
    zoneAll: "Сите",
    zoneHall: "Сала",
    zoneTerrace: "Тераса",
    addTableBtn: "+ Додај маса",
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
    pricingTitle: "Пакети и Цени — edsoft",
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
    newTableNamePlaceholder: "На пр. Маса 9",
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
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 18, y: 24 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Резервација", x: 50, y: 24 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 82, y: 24 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 34, y: 48 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 66, y: 48 },
        { id: "t6", name: "6", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "", x: 22, y: 78 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 78 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "21:30 — Прослава", x: 78, y: 78 }
      ],
      expenses: [
        { id: "e1", title: "Набавка пијалоци", category: "supplies", amount: 5200 },
        { id: "e2", title: "Намирници за кујна", category: "supplies", amount: 6400 },
        { id: "e3", title: "Дневни ситни трошоци", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "Потврда на вечерни резервации", time: "17:00", done: true },
        { id: "p2", text: "Нарачка на кафе и пијалоци", time: "18:30", done: false },
        { id: "p3", text: "Збир на дневни трошоци", time: "23:15", done: false }
      ]
    }
  },
  sq: {
    trialBadge: "7 ditë provë falas",
    tabTables: "Tavolina dhe Vende të Lira",
    tabExpenses: "Shpenzime Ditore",
    tabPlanner: "Plani Ditor",
    guestStatus: "Vizitor / Modalitet lokal",
    signedInPrefix: "Kyçur:",
    authBtn: "Kyçje / Aktivizim",
    pricingBtn: "Paketat dhe Çmimet",
    mainHeading: "Pasqyra ditore e lokalit",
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
    tablesHeading: "Plani i tavolinave (3D nga lart)",
    tablesHint: "Kliko = status • ← ↑ ↓ → = lëvizje • × = fshirje.",
    zoneAll: "Të gjitha",
    zoneHall: "Salla",
    zoneTerrace: "Tarraca",
    addTableBtn: "+ Shto tavolinë",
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
    pricingTitle: "Paketat dhe Çmimet — edsoft",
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
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 18, y: 24 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Rezervim", x: 50, y: 24 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 82, y: 24 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 34, y: 48 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 66, y: 48 },
        { id: "t6", name: "6", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "", x: 22, y: 78 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 78 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "21:30 — Festë", x: 78, y: 78 }
      ],
      expenses: [
        { id: "e1", title: "Furnizim pije", category: "supplies", amount: 5200 },
        { id: "e2", title: "Ushqime për kuzhinë", category: "supplies", amount: 6400 },
        { id: "e3", title: "Shpenzime të vogla", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "Konfirmimi i rezervimeve", time: "17:00", done: true },
        { id: "p2", text: "Porosi për kafe dhe pije", time: "18:30", done: false },
        { id: "p3", text: "Përmbledhje shpenzimesh", time: "23:15", done: false }
      ]
    }
  },
  en: {
    trialBadge: "7-day free trial",
    tabTables: "Tables & Free Seats",
    tabExpenses: "Daily Expenses",
    tabPlanner: "Daily Plan",
    guestStatus: "Guest / Local mode",
    signedInPrefix: "Signed in:",
    authBtn: "Sign In / Activate",
    pricingBtn: "Plans & Pricing",
    mainHeading: "Daily venue overview",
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
    tablesHeading: "3D top-down floor plan",
    tablesHint: "Click = status • ← ↑ ↓ → = move • × = delete.",
    zoneAll: "All",
    zoneHall: "Hall",
    zoneTerrace: "Terrace",
    addTableBtn: "+ Add table",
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
    pricingTitle: "Plans & Pricing — edsoft",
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
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "", x: 18, y: 24 },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "reserved", guests: 0, note: "20:00 — Booking", x: 50, y: 24 },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 82, y: 24 },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 34, y: 48 },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "free", guests: 0, note: "", x: 66, y: 48 },
        { id: "t6", name: "6", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "", x: 22, y: 78 },
        { id: "t7", name: "7", zone: "terrace", seats: 4, status: "free", guests: 0, note: "", x: 50, y: 78 },
        { id: "t8", name: "8", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "21:30 — Event", x: 78, y: 78 }
      ],
      expenses: [
        { id: "e1", title: "Beverage restock", category: "supplies", amount: 5200 },
        { id: "e2", title: "Kitchen ingredients", category: "supplies", amount: 6400 },
        { id: "e3", title: "Daily misc costs", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "Confirm evening reservations", time: "17:00", done: true },
        { id: "p2", text: "Order coffee & drinks", time: "18:30", done: false },
        { id: "p3", text: "Check daily expense total", time: "23:15", done: false }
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

function buildChairs(count) {
  const safe = Math.max(1, Math.min(4, Number(count) || 2));
  return Array.from({ length: safe }, () => '<span class="chair-3d"></span>').join("");
}

function render
