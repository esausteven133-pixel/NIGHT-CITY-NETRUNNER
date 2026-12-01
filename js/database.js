// js/database.js
// Classified Database: archivo de inteligencia encriptado con filtros por categoría,
// buscador en tiempo real y visor detallado de expedientes.

let currentDbCategory = "all";
let currentDbSearch = "";
let selectedDbId = DATABASE_ENTRIES[0] ? DATABASE_ENTRIES[0].id : null;

// Devuelve los expedientes filtrados por categoría y texto de búsqueda
function getFilteredDatabaseEntries() {
  const query = currentDbSearch.trim().toLowerCase();

  return DATABASE_ENTRIES.filter((entry) => {
    const matchesCategory =
      currentDbCategory === "all" || entry.category === currentDbCategory;

    if (!matchesCategory) {
      return false;
    }

    if (!query) {
      return true;
    }

    const matchesDetails = entry.details.some(
      (item) =>
        item.label.toLowerCase().includes(query) ||
        item.value.toLowerCase().includes(query)
    );

    return (
      entry.title.toLowerCase().includes(query) ||
      entry.code.toLowerCase().includes(query) ||
      entry.affiliation.toLowerCase().includes(query) ||
      entry.summary.toLowerCase().includes(query) ||
      entry.notes.toLowerCase().includes(query) ||
      matchesDetails
    );
  });
}

// Renderiza el visor de expediente seleccionado a la derecha
function renderDatabaseDetail(entry) {
  const detailEl = document.getElementById("db-detail");

  if (!entry) {
    detailEl.innerHTML = `
      <p class="placeholder-text">No hay expedientes que coincidan con el criterio de búsqueda.</p>
    `;
    return;
  }

  const threatClass =
    entry.threat === "CRÍTICA"
      ? "diff-extrema"
      : entry.threat === "ALTA" || entry.threat === "ALTO"
        ? "diff-alta"
        : entry.threat === "MEDIA"
          ? "diff-media"
          : "diff-baja";

  const metadataHTML = entry.details
    .map(
      (item) => `
      <div class="db-meta-box">
        <span class="db-meta-label">${item.label}</span>
        <strong class="db-meta-val">${item.value}</strong>
      </div>
    `
    )
    .join("");

  detailEl.innerHTML = `
    <div class="db-dossier-header">
      <div>
        <span class="db-code">${entry.code} // ${DATABASE_CATEGORIES[entry.category]}</span>
        <h3 class="db-dossier-title">${entry.title}</h3>
        <p class="db-affiliation">AFILIACIÓN / SECTOR: ${entry.affiliation}</p>
      </div>
      <span class="badge ${threatClass}">AMENAZA: ${entry.threat}</span>
    </div>

    <div class="db-meta-grid">
      ${metadataHTML}
    </div>

    <div class="db-section">
      <h4 class="db-section-label">SÍNTESIS DE INTELIGENCIA</h4>
      <p class="db-summary">${entry.summary}</p>
    </div>

    <div class="db-intel-note">
      <span class="db-note-tag">[NOTA ENCRIPTADA DE NETRUNNER]</span>
      <p>${entry.notes}</p>
    </div>
  `;
}

// Renderiza la lista de expedientes y actualiza el detalle activo
function renderDatabase() {
  document.querySelectorAll("#db-filters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === currentDbCategory);
  });

  const entries = getFilteredDatabaseEntries();
  document.getElementById("db-count").textContent =
    `${entries.length} / ${DATABASE_ENTRIES.length} ARCHIVOS`;

  const listEl = document.getElementById("db-list");
  listEl.innerHTML = "";

  if (entries.length === 0) {
    renderDatabaseDetail(null);
    return;
  }

  // Si el expediente seleccionado quedó fuera del filtro actual, selecciona el primero visible
  if (!entries.some((item) => item.id === selectedDbId)) {
    selectedDbId = entries[0].id;
  }

  entries.forEach((entry) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `db-item ${entry.id === selectedDbId ? "active" : ""}`.trim();
    btn.dataset.id = entry.id;
    btn.innerHTML = `
      <span class="db-item-code">${entry.code}</span>
      <strong class="db-item-title">${entry.title}</strong>
      <span class="db-item-cat">${DATABASE_CATEGORIES[entry.category]}</span>
    `;
    listEl.appendChild(btn);
  });

  const activeEntry = entries.find((item) => item.id === selectedDbId) || entries[0];
  renderDatabaseDetail(activeEntry);
}

// Conecta los filtros de categoría, el buscador y la selección de expedientes
function initDatabase() {
  document.getElementById("db-filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) {
      return;
    }
    currentDbCategory = btn.dataset.category;
    renderDatabase();
  });

  document.getElementById("db-search").addEventListener("input", (event) => {
    currentDbSearch = event.target.value;
    renderDatabase();
  });

  document.getElementById("db-list").addEventListener("click", (event) => {
    const item = event.target.closest(".db-item");
    if (!item) {
      return;
    }
    selectedDbId = item.dataset.id;
    renderDatabase();
  });
}
