const STORAGE_KEY = "edsoft_arch_3d_tables_v1";

const DEFAULT_TABLES = [
  { id: "t-1", num: "1", zone: "sala", seats: 4, status: "free", x: 18, y: 22 },
  { id: "t-2", num: "2", zone: "sala", seats: 4, status: "free", x: 50, y: 22 },
  { id: "t-3", num: "3", zone: "sala", seats: 4, status: "free", x: 82, y: 22 },
  { id: "t-4", num: "4", zone: "sala", seats: 4, status: "free", x: 18, y: 50 },
  { id: "t-5", num: "5", zone: "sala", seats: 4, status: "busy", x: 50, y: 50 },
  { id: "t-6", num: "6", zone: "sala", seats: 4, status: "free", x: 82, y: 50 },
  { id: "t-7", num: "7", zone: "terasa", seats: 4, status: "free", x: 24, y: 82 },
  { id: "t-8", num: "8", zone: "terasa", seats: 4, status: "free", x: 52, y: 82 },
  { id: "t-9", num: "9", zone: "terasa", seats: 4, status: "free", x: 80, y: 82 }
];

const STATUS_ORDER = ["free", "busy", "reserved"];

const TRANSLATIONS = {
  mk: {
    brandSub: "Smart Business Management",
    heroPill: "✨ 7 ДЕНА БЕСПЛАТНО • ЕДЕН СИСТЕМ ЗА СЕ",
    heroTitle: "ПОВЕЌЕ КОНТРОЛА. ПОЛЕСНО РАБОТЕЊЕ.",
    heroDesc:
      "Архитектонски план одозгора со 3D волумен — кликни маса за статус, помести ја со стрелките или избриши ја ако ја нема во локалот.",
    resetBtn: "↻ Врати почетен план",
    heroNote: "Зелена = Слободна • Црвена = Зафатена • Жолта = Резервирана",
    statFree: "Слободни",
    statBusy: "Зафатени",
    statReserved: "Резервирани",
    zoneAll: "Сите зони",
    zoneSala: "Сала",
    zoneTerasa: "Тераса",
    addTableBtn: "+ Додади маса",
    placeholderNum: "Бр. (на пр. 10)",
    archHint: "Клик на маса = статус • ← ↑ ↓ → = поместување • × = бришење",
    emptyState: "Нема маси во оваа зона. Додади нова маса или врати го почетниот план.",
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
      "Plan arkitektonik nga lart me volum 3D — kliko tavolinën për status, lëvize me shigjeta ose fshije nëse nuk është më në lokal.",
    resetBtn: "↻ Rikthe planin fillestar",
    heroNote: "E gjelbër = E lirë • E kuqe = E zënë • E verdhë = E rezervuar",
    statFree: "Të lira",
    statBusy: "Të zëna",
    statReserved: "Të rezervuara",
    zoneAll: "Të gjitha zonat",
    zoneSala: "Salla",
    zoneTerasa: "Terrasa",
    addTableBtn: "+ Shto tavolinë",
    placeholderNum: "Nr. (p.sh. 10)",
    archHint: "Kliko tavolinën = status • ← ↑ ↓ → = lëvizje • × = fshirje",
    emptyState: "Nuk ka tavolina në këtë zonë. Shto një të re ose rikthe planin fillestar.",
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
      "Top-down architectural 3D floorplan — click a table for status, nudge it with arrows, or remove it if no longer in the venue.",
    resetBtn: "↻ Reset floorplan",
    heroNote: "Green = Free • Red = Occupied • Yellow = Reserved",
    statFree: "Free",
    statBusy: "Occupied",
    statReserved: "Reserved",
    zoneAll: "All zones",
    zoneSala: "Indoor Hall",
    zoneTerasa: "Terrace",
    addTableBtn: "+ Add table",
    placeholderNum: "No. (e.g. 10)",
    archHint: "Click table = status • ← ↑ ↓ → = move • × = delete",
    emptyState: "No tables in this zone. Add a new table or reset the floorplan.",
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

function buildChairColumn(count) {
  const safeCount = Math.max(1, Math.min(4, count));
  return Array.from({ length: safeCount }, () => '<span class="chair-pill"></span>').join("");
}

function renderTables() {
  const layer = document.getElementById("tablesLayer");
  const floorplan = document.getElementById("archFloorplan");
  const emptyState = document.getElementById("emptyState");
  const t = TRANSLATIONS[currentLang];

  updateStats();

  const visible = currentZone === "all"
    ? tables
    : tables.filter((item) => item.zone === currentZone);

  layer.innerHTML = "";

  if (visible.length === 0) {
    floorplan.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  floorplan.classList.remove("hidden");
  emptyState.classList.add("hidden");

  visible.forEach((table) => {
    const seats = Number(table.seats) || 4;
    const leftCount = Math.ceil(seats / 2);
    const rightCount = Math.floor(seats / 2);

    const node = document.createElement("div");
    node.className = `arch-node is-${table.status}`;
    node.style.left = `${table.x ?? 50}%`;
    node.style.top = `${table.y ?? 50}%`;

    node.innerHTML = `
      <div class="arch-node-top">
        <div class="arch-move-controls">
          <button type="button" data-action="move" data-id="${table.id}" data-dx="-4" data-dy="0" title="Лево">←</button>
          <button type="button" data-action="move" data-id="${table.id}" data-dx="0" data-dy="-4" title="Горе">↑</button>
          <button type="button" data-action="move" data-id="${table.id}" data-dx="0" data-dy="4" title="Долу">↓</button>
          <button type="button" data-action="move" data-id="${table.id}" data-dx="4" data-dy="0" title="Десно">→</button>
        </div>
        <button
          type="button"
          class="delete-3d-btn"
          data-action="delete"
          data-id="${table.id}"
          title="${t.deleteTitle}"
          aria-label="${t.deleteTitle}"
        >×</button>
      </div>

      <div class="table-topdown-row" data-action="cycle" data-id="${table.id}" title="${t.statusText[table.status]}">
        <div class="side-chairs side-left">${buildChairColumn(leftCount)}</div>
        <div class="round-table-top">${escapeHtml(table.num)}</div>
        <div class="side-chairs side-right">${buildChairColumn(rightCount)}</div>
      </div>

      <div class="arch-status-label">${t.statusText[table.status]}</div>
    `;

    layer.appendChild(node);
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

function moveTable(id, dx, dy) {
  tables = tables.map((item) => {
    if (item.id !== id) return item;
    return {
      ...item,
      x: Math.max(10, Math.min(90, Number(item.x ?? 50) + dx)),
      y: Math.max(12, Math.min(88, Number(item.y ?? 50) + dy))
    };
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

    const zone = zoneInput.value;
    tables.push({
      id: "t-" + Date.now(),
      num,
      zone,
      seats: Math.max(2, Number(seatsInput.value) || 4),
      status: "free",
      x: 50,
      y: zone === "terasa" ? 80 : 35
    });

    saveTables();
    renderTables();

    numInput.value = "";
    numInput.focus();
  });

  document.getElementById("tablesLayer").addEventListener("click", (e) => {
    const target = e.target.closest("[data-action]");
    if (!target) return;

    const { action, id } = target.dataset;
    if (action === "cycle") cycleStatus(id);
    if (action === "delete") deleteTable(id);
    if (action === "move") {
      moveTable(id, Number(target.dataset.dx || 0), Number(target.dataset.dy || 0));
    }
  });

  document.getElementById("resetDemoBtn").addEventListener("click", () => {
    tables = structuredClone(DEFAULT_TABLES);
    saveTables();
    renderTables();
  });
});
