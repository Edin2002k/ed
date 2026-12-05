const STORAGE_KEY = "edsoft_3d_tables_v1";

const DEFAULT_TABLES = [
  { id: "t-1", num: "1", zone: "sala", seats: 4, status: "free" },
  { id: "t-2", num: "2", zone: "sala", seats: 4, status: "free" },
  { id: "t-3", num: "3", zone: "sala", seats: 4, status: "free" },
  { id: "t-4", num: "4", zone: "sala", seats: 4, status: "free" },
  { id: "t-5", num: "5", zone: "sala", seats: 4, status: "busy" },
  { id: "t-6", num: "6", zone: "sala", seats: 4, status: "free" },
  { id: "t-7", num: "7", zone: "terasa", seats: 4, status: "free" },
  { id: "t-8", num: "8", zone: "terasa", seats: 4, status: "free" },
  { id: "t-9", num: "9", zone: "terasa", seats: 4, status: "free" }
];

const STATUS_ORDER = ["free", "busy", "reserved"];

const TRANSLATIONS = {
  mk: {
    brandSub: "Smart Business Management",
    heroPill: "✨ 7 ДЕНА БЕСПЛАТНО • ЕДЕН СИСТЕМ ЗА СЕ",
    heroTitle: "ПОВЕЌЕ КОНТРОЛА. ПОЛЕСНО РАБОТЕЊЕ.",
    heroDesc:
      "Преглед на маси со 3D волумен и столчиња по зони — кликни на маса за статус, или избриши ја ако ја нема во локалот.",
    resetBtn: "↻ Врати 1–9 маси",
    heroNote: "Зелена = Слободна • Црвена = Зафатена • Жолта = Резервирана",
    statFree: "Слободни",
    statBusy: "Зафатени",
    statReserved: "Резервирани",
    zoneAll: "Сите зони",
    zoneSala: "Сала",
    zoneTerasa: "Тераса",
    addTableBtn: "+ Додади маса",
    placeholderNum: "Бр. (на пр. 10)",
    emptyState: "Нема маси во оваа зона. Додади нова маса или врати ги почетните.",
    deleteTitle: "Избриши маса",
    statusText: {
      free: "Слободна",
      busy: "Зафатена",
      reserved: "Резервирана"
    }
  },
  sq: {
    brandSub: "Smart Business Management",
    heroPill: "✨ 7 DITË FALAS • NJË SISTEM PËR TË GJITHA",
    heroTitle: "MË SHUMË KONTROLL. PUNË MË E LEHTË.",
    heroDesc:
      "Pamje 3D e tavolinave me karrige sipas zonave — kliko tavolinën për status ose fshije nëse nuk është më në lokal.",
    resetBtn: "↻ Rikthe 1–9 tavolina",
    heroNote: "E gjelbër = E lirë • E kuqe = E zënë • E verdhë = E rezervuar",
    statFree: "Të lira",
    statBusy: "Të zëna",
    statReserved: "Të rezervuara",
    zoneAll: "Të gjitha zonat",
    zoneSala: "Salla",
    zoneTerasa: "Terrasa",
    addTableBtn: "+ Shto tavolinë",
    placeholderNum: "Nr. (p.sh. 10)",
    emptyState: "Nuk ka tavolina në këtë zonë. Shto një të re ose rikthe fillestaret.",
    deleteTitle: "Fshi tavolinën",
    statusText: {
      free: "E lirë",
      busy: "E zënë",
      reserved: "E rezervuar"
    }
  },
  en: {
    brandSub: "Smart Business Management",
    heroPill: "✨ 7 DAYS FREE • ALL-IN-ONE SYSTEM",
    heroTitle: "MORE CONTROL. EASIER OPERATIONS.",
    heroDesc:
      "3D round tables with chairs by zone — click any table to switch status, or remove it if it is no longer in the venue.",
    resetBtn: "↻ Reset 1–9 tables",
    heroNote: "Green = Free • Red = Occupied • Yellow = Reserved",
    statFree: "Free",
    statBusy: "Occupied",
    statReserved: "Reserved",
    zoneAll: "All zones",
    zoneSala: "Indoor Hall",
    zoneTerasa: "Terrace",
    addTableBtn: "+ Add table",
    placeholderNum: "No. (e.g. 10)",
    emptyState: "No tables in this zone. Add a new table or reset defaults.",
    deleteTitle: "Delete table",
    statusText: {
      free: "Free",
      busy: "Occupied",
      reserved: "Reserved"
    }
  }
};

let currentLang = "mk";
let currentZone = "all";
let tables = loadTables();

function loadTables() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_TABLES);
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : structuredClone(DEFAULT_TABLES);
  } catch {
    return structuredClone(DEFAULT_TABLES);
  }
}

function saveTables() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tables));
}

function getZoneLabel(zone) {
  const t = TRANSLATIONS[currentLang];
  return zone === "terasa" ? t.zoneTerasa : t.zoneSala;
}

function applyTranslations() {
  const t = TRANSLATIONS[currentLang];
  document.documentElement.lang = currentLang;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) {
      el.textContent = t[key];
    }
  });

  const numInput = document.getElementById("tableNumberInput");
  if (numInput) {
    numInput.placeholder = t.placeholderNum;
  }
}

function updateStats() {
  document.getElementById("countFree").textContent = tables.filter((t) => t.status === "free").length;
  document.getElementById("countBusy").textContent = tables.filter((t) => t.status === "busy").length;
  document.getElementById("countReserved").textContent = tables.filter((t) => t.status === "reserved").length;
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function renderTables() {
  const grid = document.getElementById("tablesGrid");
  const emptyState = document.getElementById("emptyState");
  const t = TRANSLATIONS[currentLang];

  updateStats();

  const visible = currentZone === "all"
    ? tables
    : tables.filter((item) => item.zone === currentZone);

  grid.innerHTML = "";

  if (visible.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  visible.forEach((table) => {
    const unit = document.createElement("div");
    unit.className = `table-3d-unit is-${table.status}`;

    unit.innerHTML = `
      <button
        type="button"
        class="delete-3d-btn"
        data-action="delete"
        data-id="${table.id}"
        title="${t.deleteTitle}"
        aria-label="${t.deleteTitle}"
      >×</button>

      <div class="table-stage" data-action="cycle" data-id="${table.id}" title="${t.statusText[table.status]}">
        <span class="chair chair-top"></span>
        <span class="chair chair-right"></span>
        <span class="chair chair-bottom"></span>
        <span class="chair chair-left"></span>
        <div class="round-table-top">${escapeHtml(table.num)}</div>
      </div>

      <div class="table-meta">
        <span class="zone-chip ${table.zone === "terasa" ? "terasa" : ""}">${getZoneLabel(table.zone)}</span>
        <span>${t.statusText[table.status]}</span>
      </div>
    `;

    grid.appendChild(unit);
  });
}

function cycleStatus(id) {
  tables = tables.map((item) => {
    if (item.id !== id) return item;
    const nextIndex = (STATUS_ORDER.indexOf(item.status) + 1) % STATUS_ORDER.length;
    return { ...item, status: STATUS_ORDER[nextIndex] };
  });
  saveTables();
  renderTables();
}

function deleteTable(id) {
  tables = tables.filter((item) => item.id !== id);
  saveTables();
  renderTables();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTranslations();
  renderTables();

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLang = btn.dataset.lang;
      applyTranslations();
      renderTables();
    });
  });

  document.querySelectorAll(".zone-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".zone-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentZone = btn.dataset.zone;
      renderTables();
    });
  });

  document.getElementById("addTableForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const numInput = document.getElementById("tableNumberInput");
    const zoneInput = document.getElementById("tableZoneInput");
    const seatsInput = document.getElementById("tableSeatsInput");

    const num = numInput.value.trim();
    if (!num) return;

    tables.push({
      id: "t-" + Date.now(),
      num,
      zone: zoneInput.value,
      seats: Math.max(2, Number(seatsInput.value) || 4),
      status: "free"
    });

    saveTables();
    renderTables();

    numInput.value = "";
    numInput.focus();
  });

  document.getElementById("tablesGrid").addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const { action, id } = target.dataset;
    if (action === "cycle") cycleStatus(id);
    if (action === "delete") deleteTable(id);
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    tables = structuredClone(DEFAULT_TABLES);
    saveTables();
    renderTables();
  });
});
