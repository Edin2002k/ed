const STORAGE_KEY = "edsoft_laptop_exact_v8";

const I18N = {
  mk: {
    navHome: "Почетна",
    navTables: "Маси",
    navReservations: "Резервации",
    navExpenses: "Трошоци",
    navReports: "Извештаи",
    navSettings: "Поставки",
    sideTrial: "7 ДЕНА БЕСПЛАТНО",
    welcomePrefix: "Добредојде,",
    kpiFree: "Слободни места",
    kpiOccupied: "Зафатени маси",
    kpiReserved: "Резервирани",
    kpiExpenses: "Дневни трошоци",
    floorHeading: "Распоред на маси",
    addMini: "+ Маса",
    zoneHall: "Сала",
    zoneTerrace: "Тераса",
    zoneAll: "Сите",
    expCardHeading: "Дневни трошоци",
    quickAddExp: "+ Внеси",
    shiftCardHeading: "План за смена",
    quickShift: "Уреди",
    days: ["Пон", "Вто", "Сре", "Чет", "Пет", "Саб", "Нед"],
    status: { free: "Слободна", occupied: "Зафатена", reserved: "Резервирана" },
    zones: { hall: "Сала", terrace: "Тераса" },
    seatsLabel: "места",
    fullTablesTitle: "Управување со сите маси",
    fullTablesSub: "Кликни на било која маса за промена на статус, гости или резервација.",
    addNewTable: "+ Додај нова маса",
    resTitle: "Резервации и План за смена",
    resSub: "Додај резервација или задача за тековната смена.",
    planPlaceholder: "На пр. Резервирани 2 маси за 20:00...",
    addBtn: "+ Додај",
    expPageTitle: "Дневни трошоци (МКД)",
    expPageSub: "Евиденција на набавки, сметки и дневни исплати.",
    expDescPlaceholder: "Опис на трошок",
    expAmtPlaceholder: "Износ (ден.)",
    categories: { supplies: "Набавки", bills: "Сметки", staff: "Персонал", other: "Останато" },
    thDesc: "Опис",
    thCat: "Категорија",
    thAmt: "Износ",
    thAct: "Акција",
    delBtn: "Избриши",
    repTitle: "Дневен извештај",
    setTitle: "Поставки на локалот",
    lblVenue: "Име на локал",
    lblUser: "Име на менаџер",
    lblShift: "Работна смена",
    saveSettings: "Зачувај поставки",
    resetDemo: "Ресетирај Демо",
    modalTable: "Маса",
    lblStatus: "Статус",
    lblGuests: "Број на гости",
    lblNote: "Резервација / Белешка",
    cancelBtn: "Откажи",
    saveBtn: "Зачувај",
    addTableTitle: "Додај маса",
    lblNewNum: "Број / Име на маса",
    lblNewZone: "Зона",
    lblNewSeats: "Столчиња",
    pricingTitle: "EDSOFT — 7 дена бесплатно",
    pricingSub: "Одбери пакет по 7-дневниот бесплатен пробен период.",
    startFreeBtn: "Започни 7 дена бесплатно",
    plans: [
      { name: "Основен", price: "990 МКД / мес.", features: ["До 15 маси", "Слободни места во живо", "Дневни трошоци"] },
      { name: "Професионален", price: "1.990 МКД / мес.", popular: true, features: ["Неограничени маси", "Сала и Тераса", "Резервации и извештаи"] },
      { name: "Premium", price: "2.990 МКД / мес.", features: ["Повеќе локали", "Неограничени уреди", "Приоритетна поддршка"] }
    ],
    seed: {
      venueName: "Ресторан „Камелот“",
      userName: "Иван",
      shiftHours: "Смена: 14:00 – 22:00",
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "4 гости" },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "7", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t8", name: "8", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t9", name: "9", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t10", name: "Т1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "2 гости" },
        { id: "t11", name: "Т2", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "20:00 — Марко" },
        { id: "t12", name: "Т3", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" }
      ],
      expenses: [
        { id: "e1", title: "Набавка пијалоци", category: "supplies", amount: 5250 },
        { id: "e2", title: "Намирници за кујна", category: "supplies", amount: 6100 },
        { id: "e3", title: "Дневни ситни трошоци", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "Резервирани 2 маси", time: "20:00", done: false },
        { id: "p2", text: "Нарачка на кафе и пијалоци", time: "18:30", done: false }
      ]
    }
  },
  sq: {
    navHome: "Ballina",
    navTables: "Tavolinat",
    navReservations: "Rezervimet",
    navExpenses: "Shpenzimet",
    navReports: "Raportet",
    navSettings: "Cilësimet",
    sideTrial: "7 DITË FALAS",
    welcomePrefix: "Mirë se vini,",
    kpiFree: "Vende të lira",
    kpiOccupied: "Tavolina të zëna",
    kpiReserved: "Të rezervuara",
    kpiExpenses: "Shpenzime ditore",
    floorHeading: "Plani i tavolinave",
    addMini: "+ Tavolinë",
    zoneHall: "Salla",
    zoneTerrace: "Tarraca",
    zoneAll: "Të gjitha",
    expCardHeading: "Shpenzime ditore",
    quickAddExp: "+ Shto",
    shiftCardHeading: "Plani i turnit",
    quickShift: "Ndrysho",
    days: ["Hën", "Mar", "Mër", "Enj", "Pre", "Sht", "Die"],
    status: { free: "E lirë", occupied: "E zënë", reserved: "E rezervuar" },
    zones: { hall: "Salla", terrace: "Tarraca" },
    seatsLabel: "vende",
    fullTablesTitle: "Menaxhimi i të gjitha tavolinave",
    fullTablesSub: "Kliko mbi tavolinë për të ndryshuar statusin ose rezervimin.",
    addNewTable: "+ Shto tavolinë të re",
    resTitle: "Rezervimet dhe Plani i turnit",
    resSub: "Shto rezervim ose detyrë për turnin aktual.",
    planPlaceholder: "P.sh. 2 tavolina të rezervuara në 20:00...",
    addBtn: "+ Shto",
    expPageTitle: "Shpenzime ditore (MKD)",
    expPageSub: "Regjistrimi i furnizimeve dhe faturave ditore.",
    expDescPlaceholder: "Përshkrimi i shpenzimit",
    expAmtPlaceholder: "Shuma (den.)",
    categories: { supplies: "Furnizime", bills: "Fatura", staff: "Stafi", other: "Të tjera" },
    thDesc: "Përshkrimi",
    thCat: "Kategoria",
    thAmt: "Shuma",
    thAct: "Veprimi",
    delBtn: "Fshi",
    repTitle: "Raporti ditor",
    setTitle: "Cilësimet e lokalit",
    lblVenue: "Emri i lokalit",
    lblUser: "Emri i menaxherit",
    lblShift: "Turni i punës",
    saveSettings: "Ruaj cilësimet",
    resetDemo: "Rivendos Demo",
    modalTable: "Tavolina",
    lblStatus: "Statusi",
    lblGuests: "Numri i mysafirëve",
    lblNote: "Rezervim / Shënim",
    cancelBtn: "Anulo",
    saveBtn: "Ruaj",
    addTableTitle: "Shto tavolinë",
    lblNewNum: "Numri / Emri i tavolinës",
    lblNewZone: "Zona",
    lblNewSeats: "Karrige",
    pricingTitle: "EDSOFT — 7 ditë falas",
    pricingSub: "Zgjidh paketën pas 7 ditëve provë falas.",
    startFreeBtn: "Fillo 7 ditë falas",
    plans: [
      { name: "Bazë", price: "990 MKD / muaj", features: ["Deri në 15 tavolina", "Vende të lira live", "Shpenzime ditore"] },
      { name: "Profesional", price: "1.990 MKD / muaj", popular: true, features: ["Tavolina të pakufizuara", "Salla dhe Tarraca", "Rezervime dhe raporte"] },
      { name: "Premium", price: "2.990 MKD / muaj", features: ["Disa lokale", "Pajisje të pakufizuara", "Mbështetje prioritare"] }
    ],
    seed: {
      venueName: "Restorant „Kamelot“",
      userName: "Ivan",
      shiftHours: "Turni: 14:00 – 22:00",
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "4 mysafirë" },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "7", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t8", name: "8", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t9", name: "9", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t10", name: "T1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "2 mysafirë" },
        { id: "t11", name: "T2", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "20:00 — Marko" },
        { id: "t12", name: "T3", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" }
      ],
      expenses: [
        { id: "e1", title: "Furnizim pije", category: "supplies", amount: 5250 },
        { id: "e2", title: "Ushqime për kuzhinë", category: "supplies", amount: 6100 },
        { id: "e3", title: "Shpenzime të vogla", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "2 tavolina të rezervuara", time: "20:00", done: false },
        { id: "p2", text: "Porosi për kafe dhe pije", time: "18:30", done: false }
      ]
    }
  },
  en: {
    navHome: "Home",
    navTables: "Tables",
    navReservations: "Reservations",
    navExpenses: "Expenses",
    navReports: "Reports",
    navSettings: "Settings",
    sideTrial: "7 DAYS FREE",
    welcomePrefix: "Welcome,",
    kpiFree: "Free seats",
    kpiOccupied: "Occupied tables",
    kpiReserved: "Reserved",
    kpiExpenses: "Daily expenses",
    floorHeading: "Floor plan",
    addMini: "+ Table",
    zoneHall: "Hall",
    zoneTerrace: "Terrace",
    zoneAll: "All",
    expCardHeading: "Daily expenses",
    quickAddExp: "+ Add",
    shiftCardHeading: "Shift plan",
    quickShift: "Edit",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    status: { free: "Free", occupied: "Occupied", reserved: "Reserved" },
    zones: { hall: "Hall", terrace: "Terrace" },
    seatsLabel: "seats",
    fullTablesTitle: "Manage all tables",
    fullTablesSub: "Click any table to update status, guests, or reservation.",
    addNewTable: "+ Add new table",
    resTitle: "Reservations & Shift Plan",
    resSub: "Add a booking or task for the current shift.",
    planPlaceholder: "e.g. 2 tables reserved at 20:00...",
    addBtn: "+ Add",
    expPageTitle: "Daily expenses (MKD)",
    expPageSub: "Log supplies, bills, and daily payouts.",
    expDescPlaceholder: "Expense description",
    expAmtPlaceholder: "Amount (MKD)",
    categories: { supplies: "Supplies", bills: "Bills", staff: "Staff", other: "Other" },
    thDesc: "Description",
    thCat: "Category",
    thAmt: "Amount",
    thAct: "Action",
    delBtn: "Delete",
    repTitle: "Daily Report",
    setTitle: "Venue Settings",
    lblVenue: "Venue name",
    lblUser: "Manager name",
    lblShift: "Shift hours",
    saveSettings: "Save settings",
    resetDemo: "Reset Demo",
    modalTable: "Table",
    lblStatus: "Status",
    lblGuests: "Guests",
    lblNote: "Reservation / Note",
    cancelBtn: "Cancel",
    saveBtn: "Save",
    addTableTitle: "Add table",
    lblNewNum: "Table number / name",
    lblNewZone: "Zone",
    lblNewSeats: "Seats",
    pricingTitle: "EDSOFT — 7 Days Free",
    pricingSub: "Pick a plan after your 7-day free trial.",
    startFreeBtn: "Start 7 days free",
    plans: [
      { name: "Basic", price: "990 MKD / mo", features: ["Up to 15 tables", "Live free seats", "Daily expenses"] },
      { name: "Professional", price: "1,990 MKD / mo", popular: true, features: ["Unlimited tables", "Hall & Terrace", "Bookings & reports"] },
      { name: "Premium", price: "2,990 MKD / mo", features: ["Multiple venues", "Unlimited devices", "Priority support"] }
    ],
    seed: {
      venueName: "Restaurant „Camelot“",
      userName: "Ivan",
      shiftHours: "Shift: 14:00 – 22:00",
      tables: [
        { id: "t1", name: "1", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t2", name: "2", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t3", name: "3", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t4", name: "4", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t5", name: "5", zone: "hall", seats: 4, status: "occupied", guests: 4, note: "4 guests" },
        { id: "t6", name: "6", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t7", name: "7", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t8", name: "8", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t9", name: "9", zone: "hall", seats: 4, status: "free", guests: 0, note: "" },
        { id: "t10", name: "T1", zone: "terrace", seats: 4, status: "occupied", guests: 2, note: "2 guests" },
        { id: "t11", name: "T2", zone: "terrace", seats: 4, status: "reserved", guests: 0, note: "20:00 — Marko" },
        { id: "t12", name: "T3", zone: "terrace", seats: 4, status: "free", guests: 0, note: "" }
      ],
      expenses: [
        { id: "e1", title: "Beverage restock", category: "supplies", amount: 5250 },
        { id: "e2", title: "Kitchen ingredients", category: "supplies", amount: 6100 },
        { id: "e3", title: "Daily misc costs", category: "other", amount: 1100 }
      ],
      plans: [
        { id: "p1", text: "2 tables reserved", time: "20:00", done: false },
        { id: "p2", text: "Order coffee & drinks", time: "18:30", done: false }
      ]
    }
  }
};

function createSeed(lang) {
  const s = I18N[lang].seed;
  return {
    lang,
    activeTab: "home",
    zoneFilter: "hall",
    venueName: s.venueName,
    userName: s.userName,
    shiftHours: s.shiftHours,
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
  return createSeed("mk");
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (_) {}
}

function fmt(n) {
  return new Intl.NumberFormat("de-DE").format(Number(n) || 0);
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

  document.querySelectorAll(".lf-btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.lang === state.lang);
  });

  document.getElementById("navHome").textContent = t.navHome;
  document.getElementById("navTables").textContent = t.navTables;
  document.getElementById("navReservations").textContent = t.navReservations;
  document.getElementById("navExpenses").textContent = t.navExpenses;
  document.getElementById("navReports").textContent = t.navReports;
  document.getElementById("navSettings").textContent = t.navSettings;
  document.getElementById("sideTrialLabel").textContent = t.sideTrial;

  document.getElementById("venueTitleText").textContent = state.venueName;
  document.getElementById("welcomePrefix").textContent = t.welcomePrefix;
  document.getElementById("userNameDisplay").textContent = state.userName;

  renderKpis();
  renderNav();
  renderFloor();
  renderExpenses();
  renderPlanner();
  renderReports();
  renderSettings();
}

function renderKpis() {
  const t = I18N[state.lang];
  const free = state.tables.filter((x) => x.status === "free");
  const occ = state.tables.filter((x) => x.status === "occupied");
  const res = state.tables.filter((x) => x.status === "reserved");

  const freeSeats = free.reduce((a, b) => a + Number(b.seats || 0), 0);
  const expTotal = state.expenses.reduce((a, b) => a + Number(b.amount || 0), 0);

  document.getElementById("kpiFreeLabel").textContent = t.kpiFree;
  document.getElementById("freeSeatsValue").textContent = freeSeats;

  document.getElementById("kpiOccupiedLabel").textContent = t.kpiOccupied;
  document.getElementById("occupiedTablesValue").textContent = occ.length;

  document.getElementById("kpiReservedLabel").textContent = t.kpiReserved;
  document.getElementById("reservedTablesValue").textContent = res.length;

  document.getElementById("kpiExpensesLabel").textContent = t.kpiExpenses;
  document.getElementById("totalExpensesValue").innerHTML = `${fmt(expTotal)} <small>ден.</small>`;

  document.getElementById("expCardHeading").textContent = t.expCardHeading;
  document.getElementById("quickAddExpBtn").textContent = t.quickAddExp;
  document.getElementById("expCardTotal").textContent = `${fmt(expTotal)} ден.`;

  const heights = [45, 58, 52, 65, 78, 86, 100];
  document.getElementById("weekBars").innerHTML = heights
    .map((h, i) => `<div class="w-bar ${i >= 5 ? "peak" : ""}" style="height:${h}%"></div>`)
    .join("");

  document.getElementById("weekLabels").innerHTML = t.days.map((d) => `<span>${d}</span>`).join("");

  document.getElementById("shiftCardHeading").textContent = t.shiftCardHeading;
  document.getElementById("quickShiftBtn").textContent = t.quickShift;
  document.getElementById("shiftHoursText").textContent = state.shiftHours;

  const firstPlan = state.plans.find((p) => !p.done) || state.plans[0];
  document.getElementById("shiftNoteText").textContent = firstPlan
    ? `Забелешка: ${firstPlan.text}`
    : "";
  document.getElementById("bellCount").textContent = state.plans.filter((p) => !p.done).length;
}

function renderNav() {
  document.querySelectorAll(".ed-nav-item").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === state.activeTab);
  });
  document.querySelectorAll(".view-section").forEach((s) => {
    s.classList.toggle("active", s.id === `view-${state.activeTab}`);
  });
}

function buildTableNode(tbl) {
  const t = I18N[state.lang];
  const div = document.createElement("div");
  div.className = `poster-table-item ${tbl.status}`;
  div.addEventListener("click", () => openTableModal(tbl.id));

  const caption = tbl.note ? tbl.note : t.status[tbl.status];
  div.innerHTML = `
    <div class="t-assembly">
      <span class="t-chair-bracket left"></span>
      <div class="t-square-3d">${esc(tbl.name)}</div>
      <span class="t-chair-bracket right"></span>
    </div>
    <span class="t-caption">${esc(caption)}</span>
  `;
  return div;
}

function renderFloor() {
  const t = I18N[state.lang];
  document.getElementById("floorHeading").textContent = t.floorHeading;
  document.getElementById("openAddTableBtn").textContent = t.addMini;
  document.getElementById("zoneHallBtn").textContent = t.zoneHall;
  document.getElementById("zoneTerraceBtn").textContent = t.zoneTerrace;
  document.getElementById("zoneAllBtn").textContent = t.zoneAll;

  document.querySelectorAll(".z-tab").forEach((b) => {
    b.classList.toggle("active", b.dataset.zone === state.zoneFilter);
  });

  const filtered = state.tables.filter(
    (tbl) => state.zoneFilter === "all" || tbl.zone === state.zoneFilter
  );

  const homeGrid = document.getElementById("posterTablesGrid");
  homeGrid.innerHTML = "";
  filtered.forEach((tbl) => homeGrid.appendChild(buildTableNode(tbl)));

  document.getElementById("fullTablesTitle").textContent = t.fullTablesTitle;
  document.getElementById("fullTablesSub").textContent = t.fullTablesSub;
  document.getElementById("openAddTableBtn2").textContent = t.addNewTable;

  const fullGrid = document.getElementById("fullTablesGrid");
  fullGrid.innerHTML = "";
  state.tables.forEach((tbl) => fullGrid.appendChild(buildTableNode(tbl)));
}

function renderExpenses() {
  const t = I18N[state.lang];
  document.getElementById("expPageTitle").textContent = t.expPageTitle;
  document.getElementById("expPageSub").textContent = t.expPageSub;
  document.getElementById("expenseTitle").placeholder = t.expDescPlaceholder;
  document.getElementById("expenseAmount").placeholder = t.expAmtPlaceholder;
  document.getElementById("addExpSubmitBtn").textContent = t.addBtn;
  document.getElementById("optSupplies").textContent = t.categories.supplies;
  document.getElementById("optBills").textContent = t.categories.bills;
  document.getElementById("optStaff").textContent = t.categories.staff;
  document.getElementById("optOther").textContent = t.categories.other;
  document.getElementById("thDesc").textContent = t.thDesc;
  document.getElementById("thCat").textContent = t.thCat;
  document.getElementById("thAmt").textContent = t.thAmt;
  document.getElementById("thAct").textContent = t.thAct;

  const tbody = document.getElementById("expensesList");
  tbody.innerHTML = "";
  state.expenses.forEach((exp) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${esc(exp.title)}</strong></td>
      <td>${t.categories[exp.category] || exp.category}</td>
      <td>${fmt(exp.amount)} ден.</td>
      <td><button type="button" class="del-btn">${t.delBtn}</button></td>
    `;
    tr.querySelector(".del-btn").addEventListener("click", () => {
      state.expenses = state.expenses.filter((x) => x.id !== exp.id);
      saveState();
      renderAll();
    });
    tbody.appendChild(tr);
  });
}

function renderPlanner() {
  const t = I18N[state.lang];
  document.getElementById("resTitle").textContent = t.resTitle;
  document.getElementById("resSub").textContent = t.resSub;
  document.getElementById("planText").placeholder = t.planPlaceholder;
  document.getElementById("addPlanBtn").textContent = t.addBtn;

  const ul = document.getElementById("plannerList");
  ul.innerHTML = "";
  state.plans.forEach((p) => {
    const li = document.createElement("li");
    li.className = "ed-task-row";
    li.innerHTML = `
      <label class="ed-task-left">
        <input type="checkbox" ${p.done ? "checked" : ""} />
        <strong>${esc(p.time || "")}</strong>
        <span class="${p.done ? "done-txt" : ""}">${esc(p.text)}</span>
      </label>
      <button type="button" class="del-btn">${t.delBtn}</button>
    `;
    li.querySelector("input").addEventListener("change", (e) => {
      p.done = e.target.checked;
      saveState();
      renderAll();
    });
    li.querySelector(".del-btn").addEventListener("click", () => {
      state.plans = state.plans.filter((x) => x.id !== p.id);
      saveState();
      renderAll();
    });
    ul.appendChild(li);
  });
}

function renderReports() {
  const t = I18N[state.lang];
  document.getElementById("repTitle").textContent = t.repTitle;
  const expSum = state.expenses.reduce((a, b) => a + Number(b.amount || 0), 0);
  const totalSeats = state.tables.reduce((a, b) => a + Number(b.seats || 0), 0);
  const guests = state.tables.reduce((a, b) => a + Number(b.guests || 0), 0);

  document.getElementById("reportSummary").innerHTML = `
    <div class="rep-box"><span>${t.kpiExpenses}</span><strong>${fmt(expSum)} ден.</strong></div>
    <div class="rep-box"><span>${t.navTables}</span><strong>${state.tables.length} (${totalSeats} ${t.seatsLabel})</strong></div>
    <div class="rep-box"><span>${t.kpiOccupied}</span><strong>${state.tables.filter((x) => x.status === "occupied").length} (${guests})</strong></div>
    <div class="rep-box"><span>${t.kpiReserved}</span><strong>${state.tables.filter((x) => x.status === "reserved").length}</strong></div>
  `;
}

function renderSettings() {
  const t = I18N[state.lang];
  document.getElementById("setTitle").textContent = t.setTitle;
  document.getElementById("lblVenueName").textContent = t.lblVenue;
  document.getElementById("lblManagerName").textContent = t.lblUser;
  document.getElementById("lblShiftTime").textContent = t.lblShift;
  document.getElementById("saveSettingsBtn").textContent = t.saveSettings;
  document.getElementById("resetDemoBtn").textContent = t.resetDemo;

  document.getElementById("settingVenueInput").value = state.venueName;
  document.getElementById("settingUserInput").value = state.userName;
  document.getElementById("settingShiftInput").value = state.shiftHours;
}

function openTableModal(id) {
  const tbl = state.tables.find((x) => x.id === id);
  if (!tbl) return;
  editingTableId = id;
  const t = I18N[state.lang];

  document.getElementById("tableModalTitle").textContent = `${t.modalTable} ${tbl.name}`;
  document.getElementById("tableModalSub").textContent = `${t.zones[tbl.zone] || tbl.zone} • ${tbl.seats} ${t.seatsLabel}`;
  document.getElementById("lblStatus").textContent = t.lblStatus;
  document.getElementById("stFree").textContent = t.status.free;
  document.getElementById("stOcc").textContent = t.status.occupied;
  document.getElementById("stRes").textContent = t.status.reserved;
  document.getElementById("lblGuests").textContent = t.lblGuests;
  document.getElementById("lblNote").textContent = t.lblNote;
  document.getElementById("deleteTableBtn").textContent = t.delBtn;
  document.getElementById("cancelTableBtn").textContent = t.cancelBtn;
  document.getElementById("saveTableBtn").textContent = t.saveBtn;

  document.getElementById("tableStatusSelect").value = tbl.status;
  document.getElementById("tableGuestsInput").value = tbl.guests || 0;
  document.getElementById("tableNoteInput").value = tbl.note || "";
  document.getElementById("tableModal").classList.remove("hidden");
}

function openAddTable() {
  const t = I18N[state.lang];
  document.getElementById("addTableTitle").textContent = t.addTableTitle;
  document.getElementById("lblNewNum").textContent = t.lblNewNum;
  document.getElementById("lblNewZone").textContent = t.lblNewZone;
  document.getElementById("optHall").textContent = t.zoneHall;
  document.getElementById("optTerrace").textContent = t.zoneTerrace;
  document.getElementById("lblNewSeats").textContent = t.lblNewSeats;
  document.getElementById("cancelAddBtn").textContent = t.cancelBtn;
  document.getElementById("confirmAddBtn").textContent = t.addBtn;
  document.getElementById("addTableModal").classList.remove("hidden");
}

function openPricing() {
  const t = I18N[state.lang];
  document.getElementById("pricingTitle").textContent = t.pricingTitle;
  document.getElementById("pricingSub").textContent = t.pricingSub;
  document.getElementById("pricingGrid").innerHTML = t.plans
    .map(
      (p) => `
      <div class="plan-box ${p.popular ? "highlight" : ""}">
        <div>
          <strong>${esc(p.name)}</strong>
          <div style="font-size:1.25rem;font-weight:900;color:var(--blue-kpi);margin:6px 0;">${esc(p.price)}</div>
          <ul style="padding-left:16px;margin:0;font-size:0.82rem;color:var(--ink-muted);">
            ${p.features.map((f) => `<li>${esc(f)}</li>`).join("")}
          </ul>
        </div>
        <button type="button" class="primary-blue-btn" data-close="pricingModal">${t.startFreeBtn}</button>
      </div>
    `
    )
    .join("");
  document.querySelectorAll("#pricingGrid [data-close]").forEach((b) => {
    b.addEventListener("click", () => document.getElementById("pricingModal").classList.add("hidden"));
  });
  document.getElementById("pricingModal").classList.remove("hidden");
}

function bindEvents() {
  document.querySelectorAll(".lf-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state = createSeed(b.dataset.lang);
      saveState();
      renderAll();
    });
  });

  document.querySelectorAll(".ed-nav-item").forEach((b) => {
    b.addEventListener("click", () => {
      state.activeTab = b.dataset.tab;
      saveState();
      renderNav();
    });
  });

  document.querySelectorAll("[data-jump]").forEach((b) => {
    b.addEventListener("click", () => {
      state.activeTab = b.dataset.jump;
      saveState();
      renderNav();
    });
  });

  document.getElementById("editVenueTrigger").addEventListener("click", () => {
    state.activeTab = "settings";
    renderNav();
  });

  document.getElementById("openAuthTrigger").addEventListener("click", () => {
    state.activeTab = "settings";
    renderNav();
  });

  document.getElementById("bellBtn").addEventListener("click", () => {
    state.activeTab = "reservations";
    renderNav();
  });

  document.querySelectorAll(".z-tab").forEach((b) => {
    b.addEventListener("click", () => {
      state.zoneFilter = b.dataset.zone;
      saveState();
      renderFloor();
    });
  });

  document.getElementById("openAddTableBtn").addEventListener("click", openAddTable);
  document.getElementById("openAddTableBtn2").addEventListener("click", openAddTable);
  document.getElementById("openPricingSide").addEventListener("click", openPricing);

  document.getElementById("saveTableBtn").addEventListener("click", () => {
    const tbl = state.tables.find((x) => x.id === editingTableId);
    if (!tbl) return;
    tbl.status = document.getElementById("tableStatusSelect").value;
    tbl.guests = tbl.status === "occupied" ? Number(document.getElementById("tableGuestsInput").value || 0) : 0;
    tbl.note = document.getElementById("tableNoteInput").value.trim();
    saveState();
    document.getElementById("tableModal").classList.add("hidden");
    renderAll();
  });

  document.getElementById("deleteTableBtn").addEventListener("click", () => {
    state.tables = state.tables.filter((x) => x.id !== editingTableId);
    saveState();
    document.getElementById("tableModal").classList.add("hidden");
    renderAll();
  });

  document.getElementById("addTableForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("newTableName").value.trim();
    const zone = document.getElementById("newTableZone").value;
    const seats = Number(document.getElementById("newTableSeats").value || 4);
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
    document.getElementById("addTableModal").classList.add("hidden");
    renderAll();
  });

  document.getElementById("expenseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const title = document.getElementById("expenseTitle").value.trim();
    const category = document.getElementById("expenseCategory").value;
    const amount = Number(document.getElementById("expenseAmount").value);
    if (!title || amount <= 0) return;
    state.expenses.unshift({ id: `e_${Date.now()}`, title, category, amount: Math.round(amount) });
    e.target.reset();
    saveState();
    renderAll();
  });

  document.getElementById("plannerForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = document.getElementById("planText").value.trim();
    const time = document.getElementById("planTime").value || "20:00";
    if (!text) return;
    state.plans.unshift({ id: `p_${Date.now()}`, text, time, done: false });
    e.target.reset();
    saveState();
    renderAll();
  });

  document.getElementById("saveSettingsBtn").addEventListener("click", () => {
    const v = document.getElementById("settingVenueInput").value.trim();
    const u = document.getElementById("settingUserInput").value.trim();
    const s = document.getElementById("settingShiftInput").value.trim();
    if (v) state.venueName = v;
    if (u) state.userName = u;
    if (s) state.shiftHours = s;
    saveState();
    renderAll();
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    state = createSeed(state.lang);
    saveState();
    renderAll();
  });

  document.querySelectorAll("[data-close]").forEach((b) => {
    b.addEventListener("click", () => document.getElementById(b.dataset.close).classList.add("hidden"));
  });

  document.querySelectorAll(".modal-bg").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.add("hidden");
    });
  });
}

bindEvents();
renderAll();
