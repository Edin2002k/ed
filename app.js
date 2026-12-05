const STORAGE_KEY = "edsoft_netlify_workspace_v1";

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
    backendReady: "Netlify Static Ready",
    freeSeats: "Слободни места",
    freeTablesSub: (n) => `${n} слободни маси`,
    occupiedTables: "Зафатени маси",
    guestsCountSub: (n) => `${n} гости моментално`,
    reservedTables: "Резервирани",
    totalCapacitySub: (n) => `Капацитет: ${n} места`,
    dailyExpenses: "Дневни трошоци",
    expensesCountSub: (n) => `${n} ставки денес`,
    tablesHeading: "Распоред на маси во живо",
    tablesHint: "Одбери зона или кликни на маса за брза промена.",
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
    authHint: "Локална и сесиска активација за edsoft.",
    authEmailLabel: "Корисник / е-пошта",
    authPassLabel: "Лозинка",
    closeBtn: "Затвори",
    loginBtn: "Најави се",
    loginSuccess: (user) => `Најавени како ${user}.`,
    locale: "mk-MK",
    seed: {
      tables: [
        { id: "t1", name: "Маса 1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "" },
        { id: "t2", name: "Маса 2", zone: "hall", seats: 6, status: "reserved", guests: 0, note: "20:00 — Резервација Марко" },
        { id: "t3", name: "Маса 3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "Маса 4", zone: "hall", seats: 8, status: "free", guests: 0, note: "" },
        { id: "t5", name: "Тераса 1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "" },
        { id: "t6", name: "Тераса 2", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "Тераса 3", zone: "terrace", seats: 6, status: "reserved", guests: 0, note: "21:30 — Прослава" },
        { id: "t8", name: "Тераса 4", zone: "terrace", seats: 2, status: "free", guests: 0, note: "" }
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
    backendReady: "Netlify Static Ready",
    freeSeats: "Vende të lira",
    freeTablesSub: (n) => `${n} tavolina të lira`,
    occupiedTables: "Tavolina të zëna",
    guestsCountSub: (n) => `${n} mysafirë`,
    reservedTables: "Të rezervuara",
    totalCapacitySub: (n) => `Kapaciteti: ${n} vende`,
    dailyExpenses: "Shpenzime ditore",
    expensesCountSub: (n) => `${n} zëra sot`,
    tablesHeading: "Plani i tavolinave live",
    tablesHint: "Zgjidh zonën ose kliko mbi tavolinë për ndryshim të shpejtë.",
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
    newTableNamePlaceholder: "P.sh. Tavolina 9",
    newTableZoneLabel: "Zona",
    newTableSeatsLabel: "Vende",
    confirmAddBtn: "Shto",
    authTitle: "Kyçje e sigurt",
    authHint: "Lidhje lokale dhe sesioni për edsoft.",
    authEmailLabel: "Përdoruesi / e-mail",
    authPassLabel: "Fjalëkalimi",
    closeBtn: "Mbyll",
    loginBtn: "Kyçu",
    loginSuccess: (user) => `Kyçur si ${user}.`,
    locale: "sq-AL",
    seed: {
      tables: [
        { id: "t1", name: "Tavolina 1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "" },
        { id: "t2", name: "Tavolina 2", zone: "hall", seats: 6, status: "reserved", guests: 0, note: "20:00 — Rezervim" },
        { id: "t3", name: "Tavolina 3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "Tavolina 4", zone: "hall", seats: 8, status: "free", guests: 0, note: "" },
        { id: "t5", name: "Tarraca 1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "" },
        { id: "t6", name: "Tarraca 2", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "Tarraca 3", zone: "terrace", seats: 6, status: "reserved", guests: 0, note: "21:30 — Festë" },
        { id: "t8", name: "Tarraca 4", zone: "terrace", seats: 2, status: "free", guests: 0, note: "" }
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
    backendReady: "Netlify Static Ready",
    freeSeats: "Free seats",
    freeTablesSub: (n) => `${n} free tables`,
    occupiedTables: "Occupied tables",
    guestsCountSub: (n) => `${n} guests seated`,
    reservedTables: "Reserved",
    totalCapacitySub: (n) => `Capacity: ${n} seats`,
    dailyExpenses: "Daily expenses",
    expensesCountSub: (n) => `${n} items today`,
    tablesHeading: "Live floor plan",
    tablesHint: "Pick a zone or click any table for quick updates.",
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
    newTableNamePlaceholder: "e.g. Table 9",
    newTableZoneLabel: "Zone",
    newTableSeatsLabel: "Seats",
    confirmAddBtn: "Add",
    authTitle: "Secure sign in",
    authHint: "Local and session activation for edsoft.",
    authEmailLabel: "User / email",
    authPassLabel: "Password",
    closeBtn: "Close",
    loginBtn: "Sign in",
    loginSuccess: (user) => `Signed in as ${user}.`,
    locale: "en-US",
    seed: {
      tables: [
        { id: "t1", name: "Table 1", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "" },
        { id: "t2", name: "Table 2", zone: "hall", seats: 6, status: "reserved", guests: 0, note: "20:00 — Booking" },
        { id: "t3", name: "Table 3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "Table 4", zone: "hall", seats: 8, status: "free", guests: 0, note: "" },
        { id: "t5", name: "Terrace 1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "" },
        { id: "t6", name: "Terrace 2", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "Terrace 3", zone: "terrace", seats: 6, status: "reserved", guests: 0, note: "21:30 — Event" },
        { id: "t8", name: "Terrace 4", zone: "terrace", seats: 2, status: "free", guests: 0, note: "" }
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

function renderAll() {
  const t = I18N[state.lang];
  document.documentElement.lang = state.lang;

  document.querySelectorAll(".lang-pill").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  document.getElementById("trialBadge").textContent = t.trialBadge;
  document.getElementById("tabTablesText").textContent = t.tabTables;
  document.getElementById("tabExpensesText").textContent = t.tabExpenses;
  document.getElementById("tabPlannerText").textContent = t.tabPlanner;
  document.getElementById("mainHeading").textContent = t.mainHeading;
  document.getElementById("resetDemoBtn").textContent = t.resetBtn;
  document.getElementById("openAuthBtn").textContent = t.authBtn;
  document.getElementById("openPricingBtn").textContent = t.pricingBtn;
  document.getElementById("backendStatusIndicator").textContent = t.backendReady;

  document.getElementById("authStatusText").textContent = state.user
    ? `${t.signedInPrefix} ${state.user}`
    : t.guestStatus;

  document.getElementById("currentDateLabel").textContent = new Date().toLocaleDateString(t.locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric"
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
  document.getElementById("totalExpensesValue").textContent = `${fmt(expSum)} МКД`;
  document.getElementById("expensesCountSub").textContent = t.expensesCountSub(state.expenses.length);
}

function renderTabs() {
  document.querySelectorAll(".nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === state.activeTab);
  });
  document.querySelectorAll(".tab-panel").forEach((p) => {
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
  document.getElementById("openAddTableBtn").textContent = t.addTableBtn;

  document.querySelectorAll(".zone-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.zone === state.zoneFilter);
  });

  const grid = document.getElementById("tablesGrid");
  grid.innerHTML = "";

  const list = state.tables.filter(
    (tbl) => state.zoneFilter === "all" || tbl.zone === state.zoneFilter
  );

  list.forEach((tbl) => {
    const el = document.createElement("div");
    el.className = `seat-unit ${tbl.status}`;
    el.addEventListener("click", () => openTableModal(tbl.id));

    const guestsText = tbl.status === "occupied" ? ` • ${tbl.guests} ${t.guestsLabel}` : "";
    const noteHtml = tbl.note ? `<div class="seat-note">${esc(tbl.note)}</div>` : "";

    el.innerHTML = `
      <div class="seat-top">
        <span class="seat-name">${esc(tbl.name)}</span>
        <span class="seat-zone">${t.zones[tbl.zone] || tbl.zone}</span>
      </div>
      <div class="seat-state">${t.status[tbl.status]}</div>
      <div class="seat-meta">${tbl.seats} ${t.seatsLabel}${guestsText}</div>
      ${noteHtml}
    `;
    grid.appendChild(el);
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
    const total = state.expenses
      .filter((e) => e.category === k)
      .reduce((a, b) => a + Number(b.amount || 0), 0);
    const cell = document.createElement("div");
    cell.className = "breakdown-cell";
    cell.innerHTML = `<span>${t.categories[k]}</span><strong>${fmt(total)} МКД</strong>`;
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
  document.getElementById("plannerHeading").textContent = t.plannerHeading;
  document.getElementById("plannerHint").textContent = t.plannerHint;
  document.getElementById("planText").placeholder = t.planPlaceholder;
  document.getElementById("addPlanBtn").textContent = t.addPlanBtn;

  const ul = document.getElementById("plannerList");
  ul.innerHTML = "";
  state.plans.forEach((item) => {
    const li = document.createElement("li");
    li.className = "task-row";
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
        <div class="seat-top">
          <strong>${esc(plan.name)}</strong>
          ${plan.popular ? `<span class="version-chip">${t.popular}</span>` : ""}
        </div>
        <div class="tier-price">${fmt(price)} <small style="font-size:0.78rem;color:var(--ink-dim);">${unit}</small></div>
        <ul class="tier-list">
          ${plan.features.map((f) => `<li>• ${esc(f)}</li>`).join("")}
        </ul>
      </div>
      <button type="button" class="btn btn-amber full-width">${t.startTrialBtn}</button>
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

function bindEvents() {
  document.querySelectorAll(".lang-pill").forEach((b) => {
    b.addEventListener("click", () => {
      state = makeSeed(b.dataset.lang);
      saveState();
      renderAll();
    });
  });

  document.querySelectorAll(".nav-item").forEach((b) => {
    b.addEventListener("click", () => {
      state.activeTab = b.dataset.tab;
      saveState();
      renderTabs();
    });
  });

  document.querySelectorAll(".zone-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.zoneFilter = b.dataset.zone;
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
    const seats = Math.max(1, Math.min(30, Number(document.getElementById("newTableSeats").value || 4)));
    if (!name) return;

    state.tables.push({
      id: `t_${Date.now()}`,
      name,
      zone,
      seats,
      status: "free",
      guests: 0,
      note: ""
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

  document.getElementById("openPricingBtn").addEventListener("click", () => {
    renderPricingModal();
    document.getElementById("pricingModal").classList.remove("hidden");
  });

  document.getElementById("billingMonthlyBtn").addEventListener("click", () => {
    state.billingCycle = "monthly";
    renderPricingModal();
  });

  document.getElementById("billingYearlyBtn").addEventListener("click", () => {
    state.billingCycle = "yearly";
    renderPricingModal();
  });

  document.getElementById("activationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const t = I18N[state.lang];
    const venue = document.getElementById("venueNameInput").value.trim().slice(0, 80);
    const phone = document.getElementById("venuePhoneInput").value.trim().slice(0, 40);
    const planObj = t.plans.find((p) => p.id === state.selectedPlanId) || t.plans[1];
    if (!venue || !phone) return;

    try {
      localStorage.setItem(
        "edsoft_trial_v1",
        JSON.stringify({ venue, phone, planId: planObj.id, billingCycle: state.billingCycle, savedAt: Date.now() })
      );
    } catch (_) {}

    document.getElementById("activationFeedback").textContent = t.activatedMsg(venue, planObj.name);
    e.target.reset();
  });

  document.getElementById("openAuthBtn").addEventListener("click", () => {
    document.getElementById("authFeedback").textContent = "";
    document.getElementById("authModal").classList.remove("hidden");
  });

  document.getElementById("authForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const t = I18N[state.lang];
    const email = document.getElementById("authEmail").value.trim();
    if (!email) return;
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
