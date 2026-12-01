(function () {
  const STORAGE_KEY = "nightcity_netrunner_os_v1";

  const DEFAULT_STATE = {
    alias: "V // NETRUNNER",
    level: 1,
    xp: 40,
    streetCred: 10,
    eddies: 4500,
    breachesWon: 0,
    activeContractId: "CNT-01",
    completedContracts: [],
    ownedCyberware: ["CW-01", "CW-04", "CW-09"],
    equippedCyberware: {
      Cyberdeck: "CW-01",
      "Ópticos": "CW-04",
      Blindaje: "CW-09"
    },
    selectedDistrict: "city-center",
    selectedDbId: "DB-01",
    audioEnabled: true,
    audioVolume: 0.45,
    fxEnabled: true,
    logs: [
      "[23:40:01] Sistema operativo NIGHT CITY // NETRUNNER v1.0.0 inicializado.",
      "[23:40:02] Etapa 9: Animaciones HUD, escáner láser y optimización DOM activos.",
      "[23:40:03] Etapa 10: Suite de pruebas QA y depuración verificada."
    ]
  };

  let state = loadState();
  let contractFilter = "all";
  let cyberwareSlotFilter = "all";
  let dbCategoryFilter = "all";
  let dbSearchQuery = "";
  let mapLayers = { contracts: true, net: true, labels: true };
  let commandHistory = [];
  let historyIndex = -1;
  let searchDebounceTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const breachGame = new window.BreachProtocolGame({
    onComplete: (result) => {
      if (result.success) {
        state.breachesWon += 1;
        state.eddies += result.eddies;
        addXp(result.xp);
        addLog(`Breach Protocol completado (${result.solvedCount}/${result.totalDaemons} Daemons). +€$ ${result.eddies}, +${result.xp} XP.`);
        showToast(`✔ BREACH EXITOSO: +€$ ${result.eddies} | +${result.xp} XP`);

        if (result.linkedContract) {
          completeContract(result.linkedContract.id, true);
          breachGame.setLinkedContract(null);
          updateLinkedContractBanner();
        }
      } else {
        addLog("Intento de intrusión Breach Protocol rechazado por ICE.");
        showToast("✖ INTRUSIÓN BLOQUEADA POR ICE");
      }
      saveState();
      renderAll();
    }
  });

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        equippedCyberware: {
          ...DEFAULT_STATE.equippedCyberware,
          ...(parsed.equippedCyberware || {})
        }
      };
    } catch (_) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  function addLog(msg) {
    const now = new Date();
    const stamp = now.toTimeString().split(" ")[0];
    state.logs.unshift(`[${stamp}] ${msg}`);
    if (state.logs.length > 35) state.logs.pop();
  }

  function showToast(text) {
    const container = document.getElementById("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = text;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.25s ease";
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function computeStats() {
    const base = {
      hacking: 15,
      stealth: 12,
      reflexes: 12,
      armor: 10,
      ram: 16,
      bufferBonus: 0,
      timeBonus: 0
    };
    Object.values(state.equippedCyberware).forEach(cwId => {
      const item = window.NETRUNNER_DATA.cyberware.find(c => c.id === cwId);
      if (item) {
        base.hacking += item.stats.hacking;
        base.stealth += item.stats.stealth;
        base.reflexes += item.stats.reflexes;
        base.armor += item.stats.armor;
        base.ram += item.ramBonus || 0;
        base.bufferBonus += item.bufferBonus || 0;
        base.timeBonus += item.timeBonus || 0;
      }
    });
    return base;
  }

  function addXp(amount) {
    state.xp += amount;
    while (state.xp >= state.level * 200) {
      state.xp -= state.level * 200;
      state.level += 1;
      state.streetCred += 5;
      showToast(`▲ SUBIDA DE NIVEL: NIVEL ${String(state.level).padStart(2, "0")} ALCANZADO`);
      addLog(`Operador ascendió a Nivel ${state.level} (Street Cred ${state.streetCred}).`);
    }
  }

  function runBootSequence() {
    const bootScreen = document.getElementById("boot-screen");
    const bootLog = document.getElementById("boot-log");
    const bootBar = document.getElementById("boot-bar");
    const skipBtn = document.getElementById("skip-boot-btn");

    const lines = [
      "> INICIALIZANDO KERNEL NIGHT_CITY_OS v1.0.0...",
      "> VERIFICANDO FIRMA DE CYBERDECK... [OK]",
      "> MONTANDO BASE DE DATOS CLASIFICADA (15 EXPEDIENTES)... [OK]",
      "> CALIBRANDO MAPA VECTORIAL SVG DE DISTRITOS... [OK]",
      "> ACTIVANDO SHADERS HUD Y ESCÁNER LÁSER (ETAPA 9)... [OK]",
      "> EJECUTANDO AUTODIAGNÓSTICO QA DE 7 MISIONES (ETAPA 10)... [OK]",
      "> ACCESO CONCEDIDO. BIENVENIDO, NETRUNNER."
    ];

    let idx = 0;
    let finished = false;

    function finishBoot() {
      if (finished) return;
      finished = true;
      bootScreen.classList.add("fade-out");
      setTimeout(() => bootScreen.remove(), 380);
    }

    skipBtn.addEventListener("click", () => {
      window.NetrunnerAudio.click();
      finishBoot();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !finished) finishBoot();
    });

    const interval = setInterval(() => {
      if (finished) {
        clearInterval(interval);
        return;
      }
      if (idx < lines.length) {
        bootLog.textContent += lines[idx] + "\n";
        idx += 1;
        bootBar.style.width = `${Math.round((idx / lines.length) * 100)}%`;
      } else {
        clearInterval(interval);
        setTimeout(finishBoot, 320);
      }
    }, 130);
  }

  function switchTab(tabId) {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === tabId);
    });
    document.querySelectorAll(".tab-panel").forEach(panel => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
    window.NetrunnerAudio.tab();
  }

  function applyFxState() {
    document.body.classList.toggle("fx-off", !state.fxEnabled);
    const fxBtn = document.getElementById("btn-fx-toggle");
    if (fxBtn) {
      fxBtn.textContent = state.fxEnabled ? "⚡ FX: ON" : "⚡ FX: OFF";
      fxBtn.classList.toggle("active", state.fxEnabled);
    }
  }

  function renderHud() {
    const stats = computeStats();
    document.getElementById("netrunner-alias").value = state.alias;
    document.getElementById("hud-level").textContent = `LVL ${String(state.level).padStart(2, "0")} • SC ${state.streetCred}`;
    const xpPct = Math.min(100, Math.round((state.xp / (state.level * 200)) * 100));
    document.getElementById("hud-xp-bar").style.width = `${xpPct}%`;
    document.getElementById("hud-eddies").textContent = `€$ ${state.eddies.toLocaleString()}`;
    document.getElementById("hud-ram").textContent = `${stats.ram} / ${stats.ram} GB`;

    ["hacking", "stealth", "reflexes", "armor"].forEach(k => {
      const val = Math.min(100, stats[k]);
      document.getElementById(`stat-val-${k}`).textContent = val;
      document.getElementById(`stat-bar-${k}`).style.width = `${val}%`;
    });

    const availableCount = window.NETRUNNER_DATA.contracts.filter(
      c => !state.completedContracts.includes(c.id)
    ).length;
    document.getElementById("badge-contracts").textContent = availableCount;

    const audioBtn = document.getElementById("btn-audio-toggle");
    audioBtn.textContent = state.audioEnabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    audioBtn.classList.toggle("active", state.audioEnabled);
    document.getElementById("audio-volume").value = Math.round(state.audioVolume * 100);
    applyFxState();
  }

  function renderDashboard() {
    const activeEl = document.getElementById("dash-active-contract");
    const contract = window.NETRUNNER_DATA.contracts.find(c => c.id === state.activeContractId);

    if (contract && !state.completedContracts.includes(contract.id)) {
      const distName = window.NETRUNNER_DATA.districts[contract.district]?.name || contract.district;
      activeEl.innerHTML = `
        <h3 class="yellow" style="font-family:var(--font-display);margin-bottom:0.25rem;">${escapeHtml(contract.title)}</h3>
        <div class="item-meta">FIXER: ${escapeHtml(contract.fixer)} • ZONA: ${escapeHtml(distName).toUpperCase()} • DIFICULTAD: ${escapeHtml(contract.difficulty)}</div>
        <p class="item-desc">${escapeHtml(contract.briefing)}</p>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <button class="cyber-btn cyber-btn-sm" id="dash-hack-contract">HACKEAR OBJETIVO (BREACH)</button>
          <button class="cyber-btn cyber-btn-sm cyan-outline" id="dash-locate-contract">VER EN MAPA</button>
        </div>
      `;
      document.getElementById("dash-hack-contract").addEventListener("click", () => {
        launchContractBreach(contract.id);
      });
      document.getElementById("dash-locate-contract").addEventListener("click", () => {
        state.selectedDistrict = contract.district;
        renderMap();
        switchTab("map");
      });
    } else {
      activeEl.innerHTML = `
        <p class="muted" style="margin-bottom:0.8rem;">Todos los contratos activos han sido completados o no hay ninguno seleccionado.</p>
        <button class="cyber-btn cyber-btn-sm" id="dash-jump-contracts">EXPLORAR CONTRATOS DE FIXERS</button>
      `;
      document.getElementById("dash-jump-contracts").addEventListener("click", () => switchTab("contracts"));
    }

    document.getElementById("kpi-completed").textContent = state.completedContracts.length;
    document.getElementById("kpi-breaches").textContent = state.breachesWon;
    document.getElementById("kpi-implants").textContent = Object.keys(state.equippedCyberware).length;
    document.getElementById("kpi-dossiers").textContent = window.NETRUNNER_DATA.database.length;

    const feedEl = document.getElementById("system-feed");
    feedEl.innerHTML = state.logs.map(line => `<li>${escapeHtml(line)}</li>`).join("");
  }

  function runSystemDiagnostics(showCard = true) {
    const report = window.NetrunnerDiagnostics.runAll({ computeStats });
    const card = document.getElementById("qa-report-card");
    const body = document.getElementById("qa-report-body");

    if (showCard && card && body) {
      card.classList.remove("hidden");
      body.innerHTML = `
        <div class="qa-grid">
          ${report.results.map(r => `
            <div class="qa-item ${r.pass ? "" : "fail"}">
              <div style="color:${r.pass ? "var(--cp-green)" : "var(--cp-red)"};font-weight:700;margin-bottom:0.2rem;">
                ${r.pass ? "✔ PASS" : "✖ FAIL"} // ${escapeHtml(r.name)}
              </div>
              <div class="muted">${escapeHtml(r.detail)}</div>
            </div>
          `).join("")}
        </div>
      `;
    }

    if (report.allPassed) {
      window.NetrunnerAudio.success();
      addLog("Suite QA Etapa 10: 5/5 pruebas aprobadas (7/7 misiones verificadas).");
      showToast("✔ QA TEST: 5/5 SISTEMAS Y 7 MISIONES OPERATIVOS");
    } else {
      window.NetrunnerAudio.error();
      showToast("✖ QA TEST: SE DETECTARON ADVERTENCIAS");
    }
    renderDashboard();
    return report;
  }

  function acceptContract(id) {
    if (state.completedContracts.includes(id)) return;
    state.activeContractId = id;
    const c = window.NETRUNNER_DATA.contracts.find(item => item.id === id);
    if (!c) return;
    addLog(`Contrato aceptado: "${c.title}" (${c.fixer}).`);
    showToast(`CONTRATO ACTIVO: ${c.title}`);
    window.NetrunnerAudio.click();
    saveState();
    renderAll();
  }

  function completeContract(id, viaBreach = false) {
    if (state.completedContracts.includes(id)) return;
    const c = window.NETRUNNER_DATA.contracts.find(item => item.id === id);
    if (!c) return;

    state.completedContracts.push(id);
    if (state.activeContractId === id) {
      const next = window.NETRUNNER_DATA.contracts.find(item => !state.completedContracts.includes(item.id));
      state.activeContractId = next ? next.id : null;
    }

    state.eddies += c.reward;
    state.streetCred += c.cred;
    addXp(c.xp);

    if (!viaBreach) {
      window.NetrunnerAudio.success();
    }

    addLog(`Contrato "${c.title}" completado. Pago de Fixer recibido: €$ ${c.reward}.`);
    showToast(`✔ CONTRATO COMPLETADO: +€$ ${c.reward} | +${c.cred} SC`);
    saveState();
    renderAll();
  }

  function launchContractBreach(contractId) {
    const c = window.NETRUNNER_DATA.contracts.find(item => item.id === contractId);
    if (!c) return;
    if (state.completedContracts.includes(contractId)) {
      showToast("Este contrato ya fue completado.");
      return;
    }
    state.activeContractId = contractId;
    breachGame.setLinkedContract(c);
    const diff = c.iceProfile || (c.difficulty === "Letal" ? "blackwall" : c.difficulty === "Fácil" ? "basic" : "corp");
    document.getElementById("breach-difficulty").value = diff;
    breachGame.generateBoard(computeStats(), diff);
    updateLinkedContractBanner();
    saveState();
    renderAll();
    switchTab("breach");
  }

  function updateLinkedContractBanner() {
    const banner = document.getElementById("breach-linked-contract");
    if (breachGame.linkedContract) {
      banner.classList.remove("hidden");
      banner.innerHTML = `
        <span>🎯 INTRUSIÓN VINCULADA AL CONTRATO: <strong class="yellow">${escapeHtml(breachGame.linkedContract.title)}</strong> (${escapeHtml(breachGame.linkedContract.fixer)})</span>
        <button id="unlink-contract-btn" class="cyber-btn cyber-btn-sm danger-outline">DESVINCULAR</button>
      `;
      document.getElementById("unlink-contract-btn").addEventListener("click", () => {
        breachGame.setLinkedContract(null);
        updateLinkedContractBanner();
      });
    } else {
      banner.classList.add("hidden");
    }
  }

  function renderContracts() {
    const grid = document.getElementById("contracts-grid");
    const list = window.NETRUNNER_DATA.contracts.filter(c => {
      const isDone = state.completedContracts.includes(c.id);
      const isActive = state.activeContractId === c.id && !isDone;
      if (contractFilter === "completed") return isDone;
      if (contractFilter === "active") return isActive;
      if (contractFilter === "available") return !isDone;
      return true;
    });

    grid.innerHTML = list.map(c => {
      const isDone = state.completedContracts.includes(c.id);
      const isActive = state.activeContractId === c.id && !isDone;
      const distName = window.NETRUNNER_DATA.districts[c.district]?.name || c.district;
      const diffColor = c.difficulty === "Letal" ? "red" : c.difficulty === "Difícil" ? "yellow" : "cyan";

      return `
        <article class="cyber-card">
          <div class="item-header">
            <h3 class="item-title">${escapeHtml(c.title)}</h3>
            <span class="badge ${diffColor}">${escapeHtml(c.difficulty)}</span>
          </div>
          <div class="item-meta">FIXER: ${escapeHtml(c.fixer)} • ${escapeHtml(distName).toUpperCase()}</div>
          <p class="item-desc">${escapeHtml(c.briefing)}</p>
          <div class="item-meta" style="color:var(--cp-yellow)">
            RECOMPENSA: €$ ${c.reward.toLocaleString()} • +${c.xp} XP • +${c.cred} SC
          </div>
          <div class="item-footer">
            ${isDone
              ? `<span class="badge green">✔ COMPLETADO</span>`
              : `
                <button class="cyber-btn cyber-btn-sm ${isActive ? "" : "cyan-outline"}" data-accept="${c.id}">
                  ${isActive ? "★ EN CURSO" : "ACEPTAR"}
                </button>
                <button class="cyber-btn cyber-btn-sm" data-hack="${c.id}">HACKEAR (BREACH)</button>
                <button class="cyber-btn cyber-btn-sm cyan-outline" data-finish="${c.id}" title="Completar mediante infiltración directa">INFILTRAR</button>
              `
            }
          </div>
        </article>
      `;
    }).join("");
  }

  function buyOrEquipCyberware(id) {
    const item = window.NETRUNNER_DATA.cyberware.find(c => c.id === id);
    if (!item) return;

    const owned = state.ownedCyberware.includes(id);
    if (!owned) {
      if (state.eddies < item.price) {
        window.NetrunnerAudio.error();
        showToast("✖ FONDOS INSUFICIENTES (€$)");
        return;
      }
      state.eddies -= item.price;
      state.ownedCyberware.push(id);
      addLog(`Implante adquirido: ${item.name} (-€$ ${item.price}).`);
    }

    state.equippedCyberware[item.slot] = id;
    window.NetrunnerAudio.success();
    addLog(`Cyberware equipado en [${item.slot}]: ${item.name}.`);
    showToast(`⚡ EQUIPADO: ${item.name}`);

    saveState();
    renderAll();
    breachGame.generateBoard(computeStats(), document.getElementById("breach-difficulty").value);
  }

  function renderCyberware() {
    const stats = computeStats();
    const totalBuf = 5 + (stats.bufferBonus || 0);
    document.getElementById("cyberware-bonus-banner").innerHTML =
      `BONIFICACIONES ACTIVAS DE CYBERWARE → BÚFER BREACH: <strong>${totalBuf} RANURAS</strong> • TIEMPO EXTRA ICE: <strong>+${stats.timeBonus}s</strong> • RAM TOTAL: <strong>${stats.ram} GB</strong>`;

    const grid = document.getElementById("cyberware-grid");
    const items = window.NETRUNNER_DATA.cyberware.filter(
      c => cyberwareSlotFilter === "all" || c.slot === cyberwareSlotFilter
    );

    grid.innerHTML = items.map(cw => {
      const owned = state.ownedCyberware.includes(cw.id);
      const equipped = state.equippedCyberware[cw.slot] === cw.id;
      const rarityColor = cw.rarity === "Legendario" ? "yellow" : cw.rarity === "Épico" ? "red" : cw.rarity === "Raro" ? "cyan" : "muted";

      return `
        <article class="cyber-card">
          <div class="item-header">
            <h3 class="item-title">${escapeHtml(cw.name)}</h3>
            <span class="badge ${rarityColor}">${escapeHtml(cw.rarity)}</span>
          </div>
          <div class="item-meta">RANURA: ${escapeHtml(cw.slot).toUpperCase()} ${cw.ramBonus ? `• +${cw.ramBonus} GB RAM` : ""}</div>
          <p class="item-desc">${escapeHtml(cw.description)}</p>
          <div class="stat-chips">
            ${cw.stats.hacking ? `<span class="stat-chip cyan">+${cw.stats.hacking} HACK</span>` : ""}
            ${cw.stats.stealth ? `<span class="stat-chip green">+${cw.stats.stealth} SIGILO</span>` : ""}
            ${cw.stats.reflexes ? `<span class="stat-chip yellow">+${cw.stats.reflexes} REFLEJOS</span>` : ""}
            ${cw.stats.armor ? `<span class="stat-chip red">+${cw.stats.armor} BLINDAJE</span>` : ""}
          </div>
          <div style="font-family:var(--font-mono);font-size:0.76rem;color:var(--cp-green);margin-bottom:0.75rem;">
            ★ ${escapeHtml(cw.perk)}
          </div>
          <div class="item-footer">
            <span style="font-family:var(--font-display);color:var(--cp-yellow)">
              ${owned ? "EN PROPIEDAD" : `€$ ${cw.price.toLocaleString()}`}
            </span>
            <button class="cyber-btn cyber-btn-sm ${equipped ? "" : "cyan-outline"}" data-cw="${cw.id}" ${equipped ? "disabled" : ""}>
              ${equipped ? "✔ EQUIPADO" : owned ? "EQUIPAR" : "COMPRAR E INSTALAR"}
            </button>
          </div>
        </article>
      `;
    }).join("");
  }

  function renderDatabase() {
    const listEl = document.getElementById("db-list");
    const detailEl = document.getElementById("db-detail");
    const q = dbSearchQuery.trim().toLowerCase();

    const filtered = window.NETRUNNER_DATA.database.filter(entry => {
      const catOk = dbCategoryFilter === "all" || entry.category === dbCategoryFilter;
      if (!catOk) return false;
      if (!q) return true;
      return (
        entry.title.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.summary.toLowerCase().includes(q) ||
        entry.details.toLowerCase().includes(q)
      );
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="cyber-card"><p class="muted">No se encontraron expedientes que coincidan con "${escapeHtml(dbSearchQuery)}".</p></div>`;
    } else {
      listEl.innerHTML = filtered.map(entry => `
        <div class="db-row ${entry.id === state.selectedDbId ? "selected" : ""}" data-db="${entry.id}">
          <div>
            <div style="font-family:var(--font-display);font-size:0.95rem;">${escapeHtml(entry.title)}</div>
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--cp-cyan);">${escapeHtml(entry.category)} • ${escapeHtml(entry.clearance)}</div>
          </div>
          <span class="badge yellow">${escapeHtml(entry.threat)}</span>
        </div>
      `).join("");
    }

    const activeEntry = window.NETRUNNER_DATA.database.find(e => e.id === state.selectedDbId) || filtered[0];
    if (activeEntry) {
      detailEl.innerHTML = `
        <div class="card-tag">${escapeHtml(activeEntry.clearance)} // ARCHIVO DESENCRIPTADO</div>
        <h3 style="font-family:var(--font-display);font-size:1.25rem;color:var(--cp-yellow);margin-bottom:0.35rem;">${escapeHtml(activeEntry.title)}</h3>
        <div class="item-meta">CATEGORÍA: ${escapeHtml(activeEntry.category).toUpperCase()} • AMENAZA: ${escapeHtml(activeEntry.threat)}</div>
        <p style="font-weight:600;color:#fff;margin-bottom:0.75rem;">${escapeHtml(activeEntry.summary)}</p>
        <p style="color:#c5d6ec;line-height:1.6;">${escapeHtml(activeEntry.details)}</p>
      `;
    }
  }

  function renderMap() {
    document.querySelectorAll(".district-poly").forEach(poly => {
      poly.classList.toggle("selected", poly.dataset.district === state.selectedDistrict);
    });

    const netGroup = document.getElementById("map-net-nodes");
    const contractGroup = document.getElementById("map-contract-markers");
    const labelGroup = document.getElementById("map-district-labels");

    labelGroup.style.display = mapLayers.labels ? "block" : "none";

    netGroup.innerHTML = mapLayers.net
      ? window.NETRUNNER_DATA.netAccessPoints.map(node => `
          <g class="net-node" transform="translate(${node.x}, ${node.y})">
            <rect x="-4" y="-4" width="8" height="8" fill="#00f0ff" transform="rotate(45)" />
            <title>${escapeHtml(node.name)} (${escapeHtml(node.security)})</title>
          </g>
        `).join("")
      : "";

    contractGroup.innerHTML = mapLayers.contracts
      ? window.NETRUNNER_DATA.contracts.map(c => {
          const done = state.completedContracts.includes(c.id);
          const active = state.activeContractId === c.id && !done;
          const fill = done ? "#00ff9f" : active ? "#fcee0a" : "#ff003c";
          return `
            <g class="contract-marker" data-map-contract="${c.id}" transform="translate(${c.coords.x}, ${c.coords.y})">
              <circle class="${done ? "" : "pulse-ring"}" r="11" fill="${fill}" fill-opacity="0.28" />
              <circle r="6" fill="${fill}" stroke="#05070c" stroke-width="1.5" />
              <title>${escapeHtml(c.title)} (${escapeHtml(c.fixer)})</title>
            </g>
          `;
        }).join("")
      : "";

    renderMapInspector();
  }

  function renderMapInspector(highlightedContract = null) {
    const box = document.getElementById("map-inspector-content");
    const dist = window.NETRUNNER_DATA.districts[state.selectedDistrict];
    if (!dist) return;

    const districtContracts = window.NETRUNNER_DATA.contracts.filter(c => c.district === dist.id);

    box.innerHTML = `
      <h3 style="font-family:var(--font-display);font-size:1.25rem;color:var(--cp-yellow);">${escapeHtml(dist.name).toUpperCase()}</h3>
      <div class="item-meta">${escapeHtml(dist.subtitle)}</div>
      <div style="font-family:var(--font-mono);font-size:0.8rem;margin-bottom:0.65rem;">
        <div>FACCIÓN DOMINANTE: <span class="cyan">${escapeHtml(dist.faction)}</span></div>
        <div>NIVEL DE AMENAZA: <span class="red">${escapeHtml(dist.threat)}</span></div>
        <div>NODOS DE SUBRED: <span class="green">${dist.netNodes} ACTIVOS</span></div>
      </div>
      <p class="item-desc">${escapeHtml(dist.description)}</p>
      <div class="card-tag" style="margin-top:0.8rem;">CONTRATOS EN ESTE DISTRITO (${districtContracts.length})</div>
      ${districtContracts.map(c => {
        const isHighlighted = highlightedContract && highlightedContract.id === c.id;
        const done = state.completedContracts.includes(c.id);
        return `
          <div style="padding:0.6rem;margin-bottom:0.5rem;background:${isHighlighted ? "rgba(252,238,10,0.12)" : "var(--bg-panel-alt)"};border:1px solid ${isHighlighted ? "var(--cp-yellow)" : "var(--border-dim)"};">
            <div style="font-family:var(--font-display);font-size:0.9rem;">${escapeHtml(c.title)} ${done ? "<span class='green'>[✔]</span>" : ""}</div>
            <div style="font-family:var(--font-mono);font-size:0.75rem;color:var(--cp-cyan);margin-bottom:0.4rem;">
              ${escapeHtml(c.fixer)} • €$ ${c.reward}
            </div>
            ${!done ? `<button class="cyber-btn cyber-btn-sm" data-map-hack="${c.id}">INICIAR BREACH EN SITIO</button>` : ""}
          </div>
        `;
      }).join("")}
    `;
  }

  function printTerminal(text, cls = "term-sys") {
    const out = document.getElementById("terminal-output");
    const div = document.createElement("div");
    div.className = `term-line ${cls}`;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
  }

  function initTerminal() {
    printTerminal("NIGHT CITY // NET_SHELL v1.0.0 — CONEXIÓN SEGURA ESTABLECIDA", "term-ok");
    printTerminal("Escribe 'help' para comandos o 'test' para ejecutar el diagnóstico QA.", "term-sys");
  }

  function handleCommand(rawCmd) {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    commandHistory.unshift(trimmed);
    historyIndex = -1;
    printTerminal(`root@nightcity:~# ${trimmed}`, "term-cmd");

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const arg = parts.slice(1).join(" ");

    switch (cmd) {
      case "help":
        printTerminal(
`COMANDOS DISPONIBLES EN NET_SHELL v1.0.0:
  help                    - Muestra esta guía de comandos
  status                  - Reporte de estado neuronal, nivel, RAM y fondos €$
  scan                    - Escanea subredes y nodos vulnerables cercanos
  contracts               - Lista todos los contratos de Fixers disponibles
  accept <id>             - Activa un contrato (ej. accept CNT-02)
  cyberware               - Muestra tus implantes equipados
  db <termino>            - Busca un expediente clasificado (ej. db arasaka)
  map <distrito>          - Enfoca un distrito en el mapa táctico (ej. map pacifica)
  breach [id_contrato]    - Lanza Breach Protocol (libre o vinculado a contrato)
  audio on|off|drone|test - Controla el sintetizador Web Audio API
  fx on|off               - Activa o reduce animaciones HUD y escáner CRT
  test                    - Ejecuta la suite de pruebas QA de las 7 misiones
  export                  - Descarga respaldo JSON de tu partida actual
  clear                   - Limpia la pantalla de la terminal`,
          "term-sys"
        );
        break;

      case "status": {
        const s = computeStats();
        printTerminal(
`OPERADOR: ${state.alias} | NIVEL: ${state.level} (XP: ${state.xp}/${state.level * 200}) | STREET CRED: ${state.streetCred}
FONDOS: €$ ${state.eddies.toLocaleString()} | RAM: ${s.ram} GB | BÚFER BREACH: ${5 + s.bufferBonus}
STATS: HACKING=${s.hacking} | SIGILO=${s.stealth} | REFLEJOS=${s.reflexes} | BLINDAJE=${s.armor}`,
          "term-ok"
        );
        break;
      }

      case "scan":
        window.NetrunnerAudio.scan();
        printTerminal("Escaneando frecuencias de subred en Night City...", "term-sys");
        window.NETRUNNER_DATA.netAccessPoints.forEach(n => {
          printTerminal(`  [+] ${n.id} :: ${n.name} [${n.district.toUpperCase()}] -> ${n.security}`, "term-ok");
        });
        break;

      case "contracts":
        window.NETRUNNER_DATA.contracts.forEach(c => {
          const st = state.completedContracts.includes(c.id) ? "COMPLETADO" : state.activeContractId === c.id ? "ACTIVO" : "DISPONIBLE";
          printTerminal(`  [${c.id}] ${c.title} (${c.fixer}) - €$ ${c.reward} [${st}]`, "term-sys");
        });
        break;

      case "accept": {
        const target = window.NETRUNNER_DATA.contracts.find(c => c.id.toLowerCase() === arg.toLowerCase());
        if (!target) {
          printTerminal(`Error: Contrato '${arg}' no encontrado. Usa 'contracts' para ver los IDs.`, "term-err");
        } else {
          acceptContract(target.id);
          printTerminal(`Contrato ${target.id} (${target.title}) establecido como objetivo prioritario.`, "term-ok");
        }
        break;
      }

      case "cyberware":
        Object.entries(state.equippedCyberware).forEach(([slot, id]) => {
          const cw = window.NETRUNNER_DATA.cyberware.find(x => x.id === id);
          printTerminal(`  [${slot}] -> ${cw ? cw.name : "Vacío"}`, "term-ok");
        });
        break;

      case "db": {
        if (!arg) {
          printTerminal("Uso: db <palabra_clave> (ej. db blackwall)", "term-err");
          break;
        }
        const hits = window.NETRUNNER_DATA.database.filter(d =>
          d.title.toLowerCase().includes(arg.toLowerCase()) ||
          d.details.toLowerCase().includes(arg.toLowerCase())
        );
        if (hits.length === 0) {
          printTerminal(`Sin resultados en archivo clasificado para '${arg}'.`, "term-err");
        } else {
          hits.forEach(h => printTerminal(`  [${h.id}] ${h.title} (${h.category}): ${h.summary}`, "term-ok"));
        }
        break;
      }

      case "map": {
        const key = arg.toLowerCase().replace(/\s+/g, "-");
        if (window.NETRUNNER_DATA.districts[key]) {
          state.selectedDistrict = key;
          renderMap();
          switchTab("map");
          printTerminal(`Telemetría enfocada en distrito: ${key.toUpperCase()}`, "term-ok");
        } else {
          printTerminal("Distritos válidos: watson, westbrook, city-center, heywood, santo-domingo, pacifica, badlands", "term-err");
        }
        break;
      }

      case "breach": {
        if (arg) {
          const target = window.NETRUNNER_DATA.contracts.find(c => c.id.toLowerCase() === arg.toLowerCase());
          if (!target) {
            printTerminal(`Contrato '${arg}' no encontrado. Ej: breach CNT-01`, "term-err");
            break;
          }
          launchContractBreach(target.id);
          printTerminal(`Iniciando intrusión Breach Protocol para ${target.id}: ${target.title}...`, "term-ok");
        } else {
          breachGame.setLinkedContract(null);
          updateLinkedContractBanner();
          breachGame.generateBoard(computeStats(), document.getElementById("breach-difficulty").value);
          switchTab("breach");
          printTerminal("Lanzando matriz libre de intrusión Breach Protocol...", "term-ok");
        }
        break;
      }

      case "audio": {
        const sub = arg.toLowerCase();
        if (sub === "on") {
          state.audioEnabled = true;
          window.NetrunnerAudio.setEnabled(true);
          window.NetrunnerAudio.success();
          saveState();
          renderHud();
          printTerminal("Motor Web Audio API activado.", "term-ok");
        } else if (sub === "off") {
          state.audioEnabled = false;
          window.NetrunnerAudio.setEnabled(false);
          saveState();
          renderHud();
          printTerminal("Motor Web Audio API silenciado.", "term-sys");
        } else if (sub === "drone") {
          const active = window.NetrunnerAudio.toggleDrone();
          printTerminal(active ? "Synth drone ambiental activado." : "Synth drone detenido.", "term-ok");
        } else {
          window.NetrunnerAudio.scan();
          window.NetrunnerAudio.success();
          printTerminal("Test de frecuencias Web Audio API ejecutado.", "term-ok");
        }
        break;
      }

      case "fx": {
        const sub = arg.toLowerCase();
        state.fxEnabled = sub === "off" ? false : true;
        saveState();
        applyFxState();
        printTerminal(`Efectos visuales HUD: ${state.fxEnabled ? "ACTIVADOS" : "REDUCIDOS"}.`, "term-ok");
        break;
      }

      case "test": {
        const report = runSystemDiagnostics(true);
        report.results.forEach(r => {
          printTerminal(`  [${r.pass ? "PASS" : "FAIL"}] ${r.name}: ${r.detail}`, r.pass ? "term-ok" : "term-err");
        });
        break;
      }

      case "export":
        exportBackupJson();
        printTerminal("Respaldo JSON generado y descargado.", "term-ok");
        break;

      case "clear":
        document.getElementById("terminal-output").innerHTML = "";
        break;

      default:
        window.NetrunnerAudio.error();
        printTerminal(`Comando no reconocido: '${cmd}'. Escribe 'help' para asistencia.`, "term-err");
    }
  }

  function exportBackupJson() {
    const payload = {
      project: "NIGHT CITY // NETRUNNER",
      version: "1.0.0",
      stage: "Etapa 10 Final",
      exportedAt: new Date().toISOString(),
      state
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const dateStr = new Date().toISOString().slice(0, 10);
    a.href = url;
    a.download = `netrunner-backup-${dateStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
    addLog("Respaldo de progreso exportado en formato JSON.");
    showToast("⬇ RESPALDO JSON DESCARGADO");
    saveState();
    renderDashboard();
  }

  function importBackupJson(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        const importedState = parsed.state ? parsed.state : parsed;
        if (typeof importedState.eddies !== "number" || !Array.isArray(importedState.ownedCyberware)) {
          throw new Error("Estructura JSON inválida");
        }
        state = {
          ...structuredClone(DEFAULT_STATE),
          ...importedState
        };
        saveState();
        renderAll();
        breachGame.generateBoard(computeStats(), document.getElementById("breach-difficulty").value);
        window.NetrunnerAudio.success();
        addLog(`Partida restaurada desde archivo JSON (${file.name}).`);
        showToast("✔ RESPALDO JSON IMPORTADO CORRECTAMENTE");
      } catch (_) {
        window.NetrunnerAudio.error();
        showToast("✖ ERROR AL IMPORTAR JSON: ARCHIVO NO VÁLIDO");
      }
    };
    reader.readAsText(file);
  }

  function startClock() {
    const clockEl = document.getElementById("nc-clock");
    const update = () => {
      const now = new Date();
      clockEl.textContent = now.toTimeString().split(" ")[0];
    };
    update();
    setInterval(update, 1000);
  }

  function renderAll() {
    renderHud();
    renderDashboard();
    renderContracts();
    renderCyberware();
    renderDatabase();
    renderMap();
  }

  function bindEvents() {
    document.querySelectorAll(".nav-btn").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
      btn.addEventListener("mouseenter", () => window.NetrunnerAudio.hover());
    });

    document.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => switchTab(btn.dataset.jump));
    });

    document.getElementById("netrunner-alias").addEventListener("change", (e) => {
      state.alias = e.target.value.trim() || "V // NETRUNNER";
      saveState();
      addLog(`Alias actualizado a: ${state.alias}`);
      renderDashboard();
    });

    document.getElementById("btn-fx-toggle").addEventListener("click", () => {
      state.fxEnabled = !state.fxEnabled;
      window.NetrunnerAudio.click();
      saveState();
      applyFxState();
      showToast(state.fxEnabled ? "⚡ EFECTOS HUD ACTIVADOS" : "⚡ MODO RENDIMIENTO (FX REDUCIDOS)");
    });

    window.NetrunnerAudio.setEnabled(state.audioEnabled);
    window.NetrunnerAudio.setVolume(state.audioVolume);

    document.getElementById("btn-audio-toggle").addEventListener("click", () => {
      state.audioEnabled = !state.audioEnabled;
      window.NetrunnerAudio.setEnabled(state.audioEnabled);
      if (state.audioEnabled) window.NetrunnerAudio.click();
      saveState();
      renderHud();
    });

    document.getElementById("audio-volume").addEventListener("input", (e) => {
      state.audioVolume = Number(e.target.value) / 100;
      window.NetrunnerAudio.setVolume(state.audioVolume);
      saveState();
    });

    document.getElementById("btn-run-qa").addEventListener("click", () => {
      switchTab("dashboard");
      runSystemDiagnostics(true);
    });

    document.getElementById("dash-btn-qa").addEventListener("click", () => {
      runSystemDiagnostics(true);
    });

    document.getElementById("btn-export-json").addEventListener("click", exportBackupJson);
    document.getElementById("input-import-json").addEventListener("change", (e) => {
      importBackupJson(e.target.files[0]);
      e.target.value = "";
    });

    document.getElementById("btn-reset-save").addEventListener("click", () => {
      if (confirm("¿Restablecer todos los datos de NIGHT CITY // NETRUNNER a valores iniciales?")) {
        state = structuredClone(DEFAULT_STATE);
        breachGame.setLinkedContract(null);
        updateLinkedContractBanner();
        saveState();
        renderAll();
        breachGame.generateBoard(computeStats(), "corp");
        window.NetrunnerAudio.error();
        showToast("↺ SISTEMA RESTABLECIDO DE FÁBRICA");
      }
    });

    const termForm = document.getElementById("terminal-form");
    const termInput = document.getElementById("terminal-input");
    termForm.addEventListener("submit", (e) => {
      e.preventDefault();
      handleCommand(termInput.value);
      termInput.value = "";
    });

    termInput.addEventListener("keydown", (e) => {
      if (e.key === "ArrowUp" && commandHistory.length > 0) {
        e.preventDefault();
        historyIndex = Math.min(commandHistory.length - 1, historyIndex + 1);
        termInput.value = commandHistory[historyIndex];
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        historyIndex = Math.max(-1, historyIndex - 1);
        termInput.value = historyIndex >= 0 ? commandHistory[historyIndex] : "";
      } else if (e.key.length === 1) {
        window.NetrunnerAudio.type();
      }
    });

    document.getElementById("btn-term-help").addEventListener("click", () => handleCommand("help"));
    document.getElementById("btn-term-test").addEventListener("click", () => handleCommand("test"));
    document.getElementById("btn-term-clear").addEventListener("click", () => handleCommand("clear"));

    document.getElementById("contracts-grid").addEventListener("click", (e) => {
      const acceptBtn = e.target.closest("[data-accept]");
      if (acceptBtn) return acceptContract(acceptBtn.dataset.accept);

      const hackBtn = e.target.closest("[data-hack]");
      if (hackBtn) return launchContractBreach(hackBtn.dataset.hack);

      const finishBtn = e.target.closest("[data-finish]");
      if (finishBtn) return completeContract(finishBtn.dataset.finish, false);
    });

    document.querySelectorAll("#contract-filters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#contract-filters .filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        contractFilter = btn.dataset.filter;
        window.NetrunnerAudio.click();
        renderContracts();
      });
    });

    document.getElementById("cyberware-grid").addEventListener("click", (e) => {
      const cwBtn = e.target.closest("[data-cw]");
      if (cwBtn && !cwBtn.disabled) buyOrEquipCyberware(cwBtn.dataset.cw);
    });

    document.querySelectorAll("#cyberware-filters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#cyberware-filters .filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        cyberwareSlotFilter = btn.dataset.slot;
        window.NetrunnerAudio.click();
        renderCyberware();
      });
    });

    document.getElementById("db-search").addEventListener("input", (e) => {
      clearTimeout(searchDebounceTimer);
      const val = e.target.value;
      searchDebounceTimer = setTimeout(() => {
        dbSearchQuery = val;
        renderDatabase();
      }, 110);
    });

    document.getElementById("db-list").addEventListener("click", (e) => {
      const row = e.target.closest(".db-row[data-db]");
      if (!row) return;
      state.selectedDbId = row.dataset.db;
      window.NetrunnerAudio.click();
      renderDatabase();
    });

    document.querySelectorAll("#db-category-filters .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#db-category-filters .filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        dbCategoryFilter = btn.dataset.cat;
        window.NetrunnerAudio.click();
        renderDatabase();
      });
    });

    document.querySelectorAll(".district-poly").forEach(poly => {
      poly.addEventListener("click", () => {
        state.selectedDistrict = poly.dataset.district;
        window.NetrunnerAudio.click();
        renderMap();
      });
    });

    document.getElementById("map-contract-markers").addEventListener("click", (e) => {
      const marker = e.target.closest("[data-map-contract]");
      if (!marker) return;
      e.stopPropagation();
      const contract = window.NETRUNNER_DATA.contracts.find(item => item.id === marker.dataset.mapContract);
      if (contract) {
        state.selectedDistrict = contract.district;
        window.NetrunnerAudio.click();
        renderMap();
        renderMapInspector(contract);
      }
    });

    document.getElementById("map-inspector-content").addEventListener("click", (e) => {
      const hackBtn = e.target.closest("[data-map-hack]");
      if (hackBtn) launchContractBreach(hackBtn.dataset.mapHack);
    });

    document.querySelectorAll("#map-layer-toggles .filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const layer = btn.dataset.layer;
        mapLayers[layer] = !mapLayers[layer];
        btn.classList.toggle("active", mapLayers[layer]);
        window.NetrunnerAudio.click();
        renderMap();
      });
    });

    document.getElementById("btn-breach-reset").addEventListener("click", () => {
      window.NetrunnerAudio.click();
      const diff = document.getElementById("breach-difficulty").value;
      breachGame.generateBoard(computeStats(), diff);
    });

    document.getElementById("breach-difficulty").addEventListener("change", (e) => {
      window.NetrunnerAudio.click();
      breachGame.generateBoard(computeStats(), e.target.value);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    renderAll();
    initTerminal();
    startClock();
    breachGame.generateBoard(computeStats(), "corp");
    runBootSequence();
  });
})();
