// js/map.js
// Night City Map: mapa vectorial SVG interactivo con selección de distritos,
// nivel de peligro, características tácticas y contratos activos en cada zona.

let selectedDistrictId = DISTRICTS_DATA[0] ? DISTRICTS_DATA[0].id : "watson";

// Construye los polígonos y nodos interactivos dentro del SVG #nc-map-svg
function buildMapSvg() {
  const sectorsLayer = document.getElementById("nc-map-sectors");
  if (!sectorsLayer) {
    return;
  }

  sectorsLayer.innerHTML = "";

  DISTRICTS_DATA.forEach((district) => {
    const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
    group.setAttribute("class", "map-sector");
    group.setAttribute("data-district", district.id);
    group.setAttribute("tabindex", "0");
    group.setAttribute("role", "button");
    group.setAttribute("aria-label", `Distrito ${district.name}`);

    const poly = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
    poly.setAttribute("points", district.svgPoints);
    poly.setAttribute("class", "map-poly");

    const pulse = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    pulse.setAttribute("cx", district.labelPos.x);
    pulse.setAttribute("cy", district.labelPos.y - 14);
    pulse.setAttribute("r", "5");
    pulse.setAttribute("class", "map-node");

    const label = document.createElementNS("http://www.w3.org/2000/svg", "text");
    label.setAttribute("x", district.labelPos.x);
    label.setAttribute("y", district.labelPos.y + 4);
    label.setAttribute("text-anchor", "middle");
    label.setAttribute("class", "map-label");
    label.textContent = district.name.toUpperCase();

    group.appendChild(poly);
    group.appendChild(pulse);
    group.appendChild(label);
    sectorsLayer.appendChild(group);
  });
}

// Renderiza la ficha táctica del distrito seleccionado
function renderDistrictDetail(district) {
  const detailEl = document.getElementById("map-district-detail");
  if (!district || !detailEl) {
    return;
  }

  // Busca contratos de Fixers vinculados a este distrito
  const localContracts =
    typeof MISSIONS_DATA !== "undefined"
      ? MISSIONS_DATA.filter(
          (m) => m.district.toLowerCase() === district.name.toLowerCase()
        )
      : [];

  const statusTags = {
    available: "DISPONIBLE",
    active: "EN CURSO",
    completed: "COMPLETADA",
  };

  const contractsHTML =
    localContracts.length > 0
      ? localContracts
          .map((m) => {
            const st = gameState.missions[m.id] || "available";
            return `<li><strong>${m.title}</strong> (${m.fixer}) — <span class="map-contract-state state-${st}">${statusTags[st]}</span></li>`;
          })
          .join("")
      : "<li>Sin contratos activos registrados en esta zona.</li>";

  const featuresHTML = district.features
    .map((feat) => `<li>${feat}</li>`)
    .join("");

  detailEl.innerHTML = `
    <div class="db-dossier-header">
      <div>
        <span class="db-code">${district.code}</span>
        <h3 class="db-dossier-title">${district.name.toUpperCase()}</h3>
        <p class="db-affiliation">CONTROL DOMINANTE: ${district.faction}</p>
      </div>
      <span class="badge diff-${district.dangerClass}">PELIGRO: ${district.dangerLevel}</span>
    </div>

    <div class="xp-block">
      <div class="xp-header">
        <span class="label">ÍNDICE DE AMENAZA TÁCTICA</span>
        <span class="xp-text">${district.threatIndex}%</span>
      </div>
      <div class="xp-track">
        <div class="xp-fill" style="width: ${district.threatIndex}%"></div>
      </div>
    </div>

    <p class="db-summary">${district.description}</p>

    <div class="map-subdistricts">
      <span class="label">SUBDISTRITOS Y SECTORES:</span>
      <div class="cw-stats-row">
        ${district.subdistricts.map((sub) => `<span class="cw-stat-pill">${sub}</span>`).join("")}
      </div>
    </div>

    <div class="map-list-block">
      <span class="label">CARACTERÍSTICAS DEL DISTRITO:</span>
      <ul class="map-bullet-list">${featuresHTML}</ul>
    </div>

    <div class="map-list-block">
      <span class="label">CONTRATOS DETECTADOS EN EL SECTOR:</span>
      <ul class="map-bullet-list">${contractsHTML}</ul>
    </div>
  `;
}

// Selecciona un distrito y sincroniza el SVG, los botones rápidos y la ficha
function selectDistrict(districtId) {
  const district = DISTRICTS_DATA.find((item) => item.id === districtId);
  if (!district) {
    return;
  }

  selectedDistrictId = districtId;

  document.querySelectorAll(".map-sector").forEach((sector) => {
    sector.classList.toggle("active", sector.dataset.district === districtId);
  });

  document.querySelectorAll("#map-quick-nav .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.district === districtId);
  });

  renderDistrictDetail(district);
}

// Renderiza el estado actual del mapa al abrir el módulo
function renderMap() {
  selectDistrict(selectedDistrictId);
}

// Inicializa el SVG y los eventos de clic/teclado en mapa y botones rápidos
function initMap() {
  buildMapSvg();

  const quickNav = document.getElementById("map-quick-nav");
  quickNav.innerHTML = DISTRICTS_DATA.map(
    (d) => `<button class="filter-btn" type="button" data-district="${d.id}">${d.name.toUpperCase()}</button>`
  ).join("");

  quickNav.addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (btn) {
      selectDistrict(btn.dataset.district);
    }
  });

  const sectorsLayer = document.getElementById("nc-map-sectors");
  sectorsLayer.addEventListener("click", (event) => {
    const sector = event.target.closest(".map-sector");
    if (sector) {
      selectDistrict(sector.dataset.district);
    }
  });

  sectorsLayer.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const sector = event.target.closest(".map-sector");
      if (sector) {
        event.preventDefault();
        selectDistrict(sector.dataset.district);
      }
    }
  });

  selectDistrict(selectedDistrictId);
}
