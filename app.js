const STORAGE_KEY = "edsoft_tables_v1";

const DEFAULT_TABLES = [
  { id: "t-1", name: "Маса 1", zone: "sala", seats: 4, status: "busy" },
  { id: "t-2", name: "Маса 2", zone: "sala", seats: 2, status: "free" },
  { id: "t-3", name: "Маса 3", zone: "sala", seats: 6, status: "reserved" },
  { id: "t-4", name: "Маса 4", zone: "terasa", seats: 4, status: "free" },
  { id: "t-5", name: "Маса 5", zone: "terasa", seats: 4, status: "busy" },
  { id: "t-6", name: "Маса 6", zone: "terasa", seats: 2, status: "free" }
];

const STATUS_ORDER = ["free", "busy", "reserved"];

const TRANSLATIONS = {
  mk: {
    brandSub: "Smart Business Management",
    heroPill: "✨ 7 ДЕНА БЕСПЛАТНО • ЕДЕН СИСТЕМ ЗА СЕ",
    heroTitle: "ПОВЕЌЕ КОНТРОЛА. ПОЛЕСНО РАБОТЕЊЕ.",
    heroDesc:
      "Дигитален асистент за ресторани, кафулиња и барови — преглед на маси по зони, брза промена на статус и бришење маси што не се во функција.",
    resetBtn: "↻ Врати почетни маси",
    heroNote: "Промените се зачувуваат локално",
    statFree: "Слободни",
    statBusy: "Зафатени",
    statReserved: "Резервирани",
    zoneAll: "Сите зони",
    zoneSala: "Сала",
    zoneTerasa: "Тераса",
    addTableBtn: "+ Додади маса",
    placeholderName: "На пр. Маса 7",
    emptyState: "Нема маси во оваа зона. Додади нова маса или врати ги почетните.",
    seatsLabel: (n) => `${n} места`,
    changeStatus: "Смени статус",
    deleteBtn: "Избриши",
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
      "Asistent dixhital për restorante, kafene dhe bare — pamje e tavolinave sipas zonave, ndërrim i shpejtë i statusit dhe fshirje e tavolinave.",
    resetBtn: "↻ Rikthe tavolinat fillestare",
    heroNote: "Ndryshimet ruhen lokalisht",
    statFree: "Të lira",
    statBusy: "Të zëna",
    statReserved: "Të rezervuara",
    zoneAll: "Të gjitha zonat",
    zoneSala: "Salla",
    zoneTerasa: "Terrasa",
    addTableBtn: "+ Shto tavolinë",
    placeholderName: "P.sh. Tavolina 7",
    emptyState: "Nuk ka tavolina në këtë zonë. Shto një të re ose rikthe fillestaret.",
    seatsLabel: (n) => `${n} vende`,
    changeStatus: "Ndrysho statusin",
    deleteBtn: "Fshi",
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
      "Digital assistant for restaurants, cafes, and bars — zone-based table cards, instant status switching, and quick removal of unused tables.",
    resetBtn: "↻ Reset default tables",
    heroNote: "Changes are saved locally",
    statFree: "Free",
    statBusy: "Occupied",
    statReserved: "Reserved",
    zoneAll: "All zones",
    zoneSala: "Indoor Hall",
    zoneTerasa: "Terrace",
    addTableBtn: "+ Add table",
    placeholderName: "E.g. Table 7",
    emptyState: "No tables in this zone. Add a new table or reset defaults.",
    seatsLabel: (n) => `${n} seats`,
    changeStatus: "Switch status",
    deleteBtn: "Delete",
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

function getTableIcon(zone, status) {
  if (zone === "terasa") {
    return status === "busy" ? "☀️🪑" : "🌿🪑";
  }
  return status === "busy" ? "🍽️" : "🪑";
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

  const nameInput = document.getElementById("tableNameInput");
  if (nameInput) {
    nameInput.placeholder = t.placeholderName;
  }
}

function updateStats() {
  document.getElementById("countFree").textContent = tables.filter((t) => t.status === "free").length;
  document.getElementById("countBusy").textContent = tables.filter((t) => t.status === "busy").length;
  document.getElementById("countReserved").textContent = tables.filter((t) => t.status === "reserved").length;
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
    const card = document.createElement("article");
    card.className = "table-card";

    card.innerHTML = `
      <div class="card-top">
        <span class="zone-tag ${table.zone === "terasa" ? "terasa" : ""}">
          ${getZoneLabel(table.zone)}
        </span>
        <span class="status-badge status-${table.status}">
          <span class="status-dot"></span>
          ${t.statusText[table.status]}
        </span>
      </div>

      <div class="table-visual">
        <div class="table-icon">${getTableIcon(table.zone, table.status)}</div>
        <div class="table-title">${escapeHtml(table.name)}</div>
        <div class="table-seats">${t.seatsLabel(table.seats)}</div>
      </div>

      <div class="card-actions">
        <button class="btn-status" data-action="cycle" data-id="${table.id}">
          ${t.changeStatus}
        </button>
        <button class="btn-delete" data-action="delete" data-id="${table.id}">
          ${t.deleteBtn}
        </button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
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
    const nameInput = document.getElementById("tableNameInput");
    const zoneInput = document.getElementById("tableZoneInput");
    const seatsInput = document.getElementById("tableSeatsInput");

    const name = nameInput.value.trim();
    if (!name) return;

    const newTable = {
      id: "t-" + Date.now(),
      name,
      zone: zoneInput.value,
      seats: Math.max(1, Number(seatsInput.value) || 4),
      status: "free"
    };

    tables.push(newTable);
    saveTables();
    renderTables();

    nameInput.value = "";
    nameInput.focus();
  });

  document.getElementById("tablesGrid").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;

    const { action, id } = btn.dataset;
    if (action === "cycle") cycleStatus(id);
    if (action === "delete") deleteTable(id);
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    tables = structuredClone(DEFAULT_TABLES);
    saveTables();
    renderTables();
  });
});
