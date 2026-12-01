// js/cyberware.js
// Cyberware Inventory: compra, equipamiento y desequipamiento de implantes cibernéticos.
// Permite equipar 1 implante activo por cada categoría anatómica (5 ranuras en total).

let currentCyberwareFilter = "all";

// Calcula la suma total de bonificaciones de todos los implantes equipados
function getEquippedCyberwareStats() {
  const totals = {
    hackPower: 0,
    stealth: 0,
    reflex: 0,
    armor: 0,
  };

  gameState.equipped.forEach((id) => {
    const implant = CYBERWARE_DATA.find((item) => item.id === id);
    if (!implant) {
      return;
    }
    totals.hackPower += implant.stats.hackPower || 0;
    totals.stealth += implant.stats.stealth || 0;
    totals.reflex += implant.stats.reflex || 0;
    totals.armor += implant.stats.armor || 0;
  });

  return totals;
}

// Muestra alertas dentro del módulo de Cyberware
function showCyberwareAlert(message, type = "ok") {
  const alertEl = document.getElementById("cyberware-alert");
  if (!alertEl) {
    return;
  }

  alertEl.textContent = message;
  alertEl.className = `mission-alert ${type}`;
  alertEl.hidden = false;
}

// Compra un implante si el jugador cumple el nivel y tiene suficientes Eurodólares
function buyImplant(implantId) {
  const implant = CYBERWARE_DATA.find((item) => item.id === implantId);
  if (!implant) {
    return;
  }

  if (gameState.inventory.includes(implantId)) {
    showCyberwareAlert(`[AVISO] Ya posees "${implant.name}" en tu almacén.`, "warn");
    return;
  }

  if (gameState.level < implant.minLevel) {
    showCyberwareAlert(
      `[ACCESO DENEGADO] Requiere Nivel ${implant.minLevel} para instalar "${implant.name}".`,
      "error"
    );
    return;
  }

  if (gameState.money < implant.price) {
    showCyberwareAlert(
      `[FONDOS INSUFICIENTES] Necesitas ED$ ${implant.price} (saldo: ED$ ${gameState.money}).`,
      "error"
    );
    return;
  }

  gameState.money -= implant.price;
  gameState.inventory.push(implantId);
  saveGame();
  renderProfile();
  renderCyberware();

  showCyberwareAlert(
    `[IMPLANTE ADQUIRIDO] "${implant.name}" transferido a tu inventario (-ED$ ${implant.price}).`,
    "ok"
  );
}

// Equipa un implante adquirido (reemplaza automáticamente otro del mismo slot si ya había uno)
function equipImplant(implantId) {
  const implant = CYBERWARE_DATA.find((item) => item.id === implantId);
  if (!implant || !gameState.inventory.includes(implantId)) {
    return;
  }

  if (gameState.equipped.includes(implantId)) {
    return;
  }

  // Busca si hay otro implante equipado en la misma categoría para sustituirlo
  let replacedName = null;
  gameState.equipped = gameState.equipped.filter((equippedId) => {
    const equippedItem = CYBERWARE_DATA.find((item) => item.id === equippedId);
    if (equippedItem && equippedItem.category === implant.category) {
      replacedName = equippedItem.name;
      return false;
    }
    return true;
  });

  gameState.equipped.push(implantId);
  saveGame();
  renderProfile();
  renderCyberware();

  const swapNote = replacedName ? ` (reemplazó a ${replacedName})` : "";
  showCyberwareAlert(
    `[CROMO CONECTADO] "${implant.name}" equipado en ranura ${CYBERWARE_CATEGORIES[implant.category]}${swapNote}.`,
    "ok"
  );
}

// Desequipa un implante activo y lo devuelve al almacén
function unequipImplant(implantId) {
  const implant = CYBERWARE_DATA.find((item) => item.id === implantId);
  if (!implant || !gameState.equipped.includes(implantId)) {
    return;
  }

  gameState.equipped = gameState.equipped.filter((id) => id !== implantId);
  saveGame();
  renderProfile();
  renderCyberware();

  showCyberwareAlert(
    `[CROMO DESCONECTADO] "${implant.name}" desequipado.`,
    "warn"
  );
}

// Actualiza los contadores superiores y las estadísticas globales del cromo equipado
function renderCyberwareTelemetry() {
  const totals = getEquippedCyberwareStats();
  const totalSlots = Object.keys(CYBERWARE_CATEGORIES).length;

  document.getElementById("cyberware-money").textContent = `ED$ ${gameState.money}`;
  document.getElementById("cyberware-slots").textContent =
    `${gameState.equipped.length} / ${totalSlots}`;

  document.getElementById("cw-stat-hack").textContent = `+${totals.hackPower}`;
  document.getElementById("cw-stat-stealth").textContent = `+${totals.stealth}`;
  document.getElementById("cw-stat-reflex").textContent = `+${totals.reflex}`;
  document.getElementById("cw-stat-armor").textContent = `+${totals.armor}`;
}

// Formatea las estadísticas individuales de cada tarjeta
function formatImplantStats(stats) {
  const labels = [
    ["hackPower", "HACK"],
    ["stealth", "SIGILO"],
    ["reflex", "REFLEJOS"],
    ["armor", "BLINDAJE"],
  ];

  return labels
    .filter(([key]) => stats[key] > 0)
    .map(([key, label]) => `<span class="cw-stat-pill">${label} +${stats[key]}</span>`)
    .join("");
}

// Renderiza el catálogo de implantes según la categoría seleccionada
function renderCyberware() {
  renderCyberwareTelemetry();

  document.querySelectorAll("#cyberware-filters .filter-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.category === currentCyberwareFilter);
  });

  const listEl = document.getElementById("cyberware-list");
  listEl.innerHTML = "";

  const items = CYBERWARE_DATA.filter((implant) => {
    if (currentCyberwareFilter === "all") {
      return true;
    }
    if (currentCyberwareFilter === "equipped") {
      return gameState.equipped.includes(implant.id);
    }
    return implant.category === currentCyberwareFilter;
  });

  if (items.length === 0) {
    const empty = document.createElement("p");
    empty.className = "placeholder-text";
    empty.textContent = "No tienes implantes equipados en este momento.";
    listEl.appendChild(empty);
    return;
  }

  items.forEach((implant) => {
    const owned = gameState.inventory.includes(implant.id);
    const equipped = gameState.equipped.includes(implant.id);
    const canAfford = gameState.money >= implant.price;
    const meetsLevel = gameState.level >= implant.minLevel;

    const card = document.createElement("article");
    card.className = `cw-card ${equipped ? "is-equipped" : owned ? "is-owned" : ""}`.trim();

    let stateBadge = `<span class="badge state-available">ED$ ${implant.price}</span>`;
    if (equipped) {
      stateBadge = `<span class="badge cw-badge-equipped">EQUIPADO</span>`;
    } else if (owned) {
      stateBadge = `<span class="badge state-active">EN INVENTARIO</span>`;
    }

    let actionHTML = "";
    if (!owned) {
      const disabledAttr = !canAfford || !meetsLevel ? "disabled" : "";
      const btnLabel = !meetsLevel
        ? `REQUIERE LVL ${implant.minLevel}`
        : !canAfford
          ? `FONDOS INSUFICIENTES`
          : `COMPRAR (ED$ ${implant.price})`;
      actionHTML = `<button class="action-btn" type="button" data-action="buy" data-id="${implant.id}" ${disabledAttr}>${btnLabel}</button>`;
    } else if (equipped) {
      actionHTML = `<button class="action-btn danger" type="button" data-action="unequip" data-id="${implant.id}">DESEQUIPAR</button>`;
    } else {
      actionHTML = `<button class="action-btn complete-btn" type="button" data-action="equip" data-id="${implant.id}">EQUIPAR IMPLANTE</button>`;
    }

    card.innerHTML = `
      <div class="cw-card-top">
        <div>
          <span class="cw-category">${CYBERWARE_CATEGORIES[implant.category]}</span>
          <h3 class="cw-name">${implant.name}</h3>
        </div>
        <div class="mission-badges">
          <span class="badge tier-${implant.tier.toLowerCase()}">${implant.tier}</span>
          ${stateBadge}
        </div>
      </div>

      <p class="cw-desc">${implant.description}</p>

      <div class="cw-stats-row">
        ${formatImplantStats(implant.stats)}
        <span class="cw-req">REQ: LVL ${implant.minLevel}</span>
      </div>

      <div class="cw-footer">
        ${actionHTML}
      </div>
    `;

    listEl.appendChild(card);
  });
}

// Conecta los filtros de categoría y acciones de compra/equipamiento
function initCyberware() {
  document.getElementById("cyberware-filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) {
      return;
    }
    currentCyberwareFilter = btn.dataset.category;
    renderCyberware();
  });

  document.getElementById("cyberware-list").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (!btn || btn.disabled) {
      return;
    }

    const { action, id } = btn.dataset;
    if (action === "buy") {
      buyImplant(id);
    } else if (action === "equip") {
      equipImplant(id);
    } else if (action === "unequip") {
      unequipImplant(id);
    }
  });
}
