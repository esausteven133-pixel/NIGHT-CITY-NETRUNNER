// js/missions.js
// Fixer Contracts: gestiona el ciclo de vida de las misiones (available -> active -> completed),
// entrega recompensas, filtra contratos y actualiza la interfaz.

let currentMissionFilter = "all";

const STATUS_LABELS = {
  available: "DISPONIBLE",
  active: "EN CURSO",
  completed: "COMPLETADA",
};

// Asegura que todas las misiones del catálogo existan en gameState.missions
// sin sobrescribir el progreso ya guardado en LocalStorage.
function syncMissionsState() {
  let changed = false;

  MISSIONS_DATA.forEach((mission) => {
    if (!gameState.missions[mission.id]) {
      gameState.missions[mission.id] = "available";
      changed = true;
    }
  });

  if (changed) {
    saveGame();
  }
}

// Muestra una alerta temporal dentro del módulo de contratos
function showMissionAlert(message, type = "ok") {
  const alertEl = document.getElementById("mission-alert");
  if (!alertEl) {
    return;
  }

  alertEl.textContent = message;
  alertEl.className = `mission-alert ${type}`;
  alertEl.hidden = false;
}

// Acepta un contrato disponible y lo pasa a estado activo
function acceptMission(missionId) {
  const mission = MISSIONS_DATA.find((item) => item.id === missionId);
  if (!mission || gameState.missions[missionId] !== "available") {
    return;
  }

  gameState.missions[missionId] = "active";
  saveGame();
  renderMissions();
  showMissionAlert(
    `[CONTRATO ACEPTADO] "${mission.title}" asignado por ${mission.fixer}.`,
    "warn"
  );
}

// Completa un contrato activo, acredita recompensas y actualiza el perfil
function completeMission(missionId) {
  const mission = MISSIONS_DATA.find((item) => item.id === missionId);
  if (!mission || gameState.missions[missionId] !== "active") {
    return;
  }

  gameState.missions[missionId] = "completed";
  const result = grantRewards(mission.rewards);
  saveGame();
  renderMissions();

  let msg =
    `[CONTRATO COMPLETADO] +ED$ ${mission.rewards.money} | ` +
    `+${mission.rewards.xp} XP | +${mission.rewards.reputation} REP.`;

  if (result.leveledUp) {
    msg += ` ¡SUBISTE AL NIVEL ${result.newLevel}!`;
  }

  showMissionAlert(msg, "ok");
}

// Actualiza la barra superior de resumen dentro de Contratos
function renderMissionsSummary() {
  const completedCount = Object.values(gameState.missions).filter(
    (status) => status === "completed"
  ).length;

  document.getElementById("missions-money").textContent = `ED$ ${gameState.money}`;
  document.getElementById("missions-level").textContent = `LVL ${gameState.level}`;
  document.getElementById("missions-progress").textContent =
    `${completedCount} / ${MISSIONS_DATA.length}`;
}

// Dibuja la lista de tarjetas de contratos según el filtro activo
function renderMissions() {
  syncMissionsState();
  renderMissionsSummary();

  // Actualiza el botón activo de los filtros
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.filter === currentMissionFilter);
  });

  const listEl = document.getElementById("missions-list");
  listEl.innerHTML = "";

  const filtered = MISSIONS_DATA.filter((mission) => {
    const status = gameState.missions[mission.id];
    return currentMissionFilter === "all" || status === currentMissionFilter;
  });

  if (filtered.length === 0) {
    const empty = document.createElement("p");
    empty.className = "placeholder-text";
    empty.textContent = "No hay contratos en esta categoría.";
    listEl.appendChild(empty);
    return;
  }

  filtered.forEach((mission) => {
    const status = gameState.missions[mission.id];
    const card = document.createElement("article");
    card.className = `mission-card status-${status}`;

    const diffClass = mission.difficulty.toLowerCase();

    let actionButton = "";
    if (status === "available") {
      actionButton = `<button class="action-btn" type="button" data-action="accept" data-id="${mission.id}">ACEPTAR CONTRATO</button>`;
    } else if (status === "active") {
      actionButton = `<button class="action-btn complete-btn" type="button" data-action="complete" data-id="${mission.id}">COMPLETAR CONTRATO</button>`;
    } else {
      actionButton = `<span class="mission-done-tag">[PAGO TRANSFERIDO]</span>`;
    }

    card.innerHTML = `
      <div class="mission-header">
        <div>
          <h3 class="mission-title">${mission.title}</h3>
          <p class="mission-meta">FIXER: ${mission.fixer} // DISTRITO: ${mission.district}</p>
        </div>
        <div class="mission-badges">
          <span class="badge diff-${diffClass}">DIFICULTAD: ${mission.difficulty}</span>
          <span class="badge state-${status}">${STATUS_LABELS[status]}</span>
        </div>
      </div>

      <p class="mission-desc">${mission.description}</p>

      <div class="mission-footer">
        <div class="mission-rewards">
          <span>RECOMPENSA:</span>
          <strong>ED$ ${mission.rewards.money}</strong>
          <strong>+${mission.rewards.xp} XP</strong>
          <strong>+${mission.rewards.reputation} REP</strong>
        </div>
        <div class="mission-actions">
          ${actionButton}
        </div>
      </div>
    `;

    listEl.appendChild(card);
  });
}

// Conecta los filtros y los botones de acción mediante delegación de eventos
function initMissions() {
  syncMissionsState();

  document.getElementById("mission-filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) {
      return;
    }
    currentMissionFilter = btn.dataset.filter;
    renderMissions();
  });

  document.getElementById("missions-list").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn) {
      return;
    }

    const { action, id } = btn.dataset;
    if (action === "accept") {
      acceptMission(id);
    } else if (action === "complete") {
      completeMission(id);
    }
  });
}
