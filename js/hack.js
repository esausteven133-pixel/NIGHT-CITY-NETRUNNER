class BreachProtocolGame {
  constructor(callbacks) {
    this.callbacks = callbacks || {};
    this.hexPool = ["1C", "55", "BD", "E9", "7A", "FF"];
    this.size = 5;
    this.matrix = [];
    this.usedCells = new Set();
    this.buffer = [];
    this.maxBuffer = 5;
    this.currentAxis = "row";
    this.activeIndex = 0;
    this.daemons = [];
    this.guaranteedPath = [];
    this.timerInterval = null;
    this.timeLeft = 35.0;
    this.baseTime = 35.0;
    this.started = false;
    this.finished = false;
    this.linkedContract = null;
    this.delegatedBound = false;
  }

  configureFromStats(stats, difficulty = "corp") {
    this.difficulty = difficulty;
    this.size = difficulty === "blackwall" ? 6 : 5;

    const extraBuffer = stats.bufferBonus || 0;
    this.maxBuffer = Math.min(8, 5 + extraBuffer);

    const extraTime = stats.timeBonus || 0;
    const diffPenalty = difficulty === "blackwall" ? -4 : difficulty === "basic" ? 6 : 0;
    this.baseTime = Math.max(22, 32 + extraTime + diffPenalty);
  }

  setLinkedContract(contract) {
    this.linkedContract = contract;
  }

  randomHex() {
    return this.hexPool[Math.floor(Math.random() * this.hexPool.length)];
  }

  generateBoard(stats, difficulty = "corp") {
    this.stopTimer();
    this.configureFromStats(stats, difficulty);

    this.matrix = Array.from({ length: this.size }, () =>
      Array.from({ length: this.size }, () => this.randomHex())
    );

    const pathCoords = [];
    const visited = new Set();
    let r = 0;
    let c = Math.floor(Math.random() * this.size);
    pathCoords.push([r, c]);
    visited.add(`${r},${c}`);

    const targetSteps = Math.min(this.maxBuffer, 5);
    for (let step = 1; step < targetSteps; step++) {
      const candidates = [];
      if (step % 2 === 1) {
        for (let nr = 0; nr < this.size; nr++) {
          if (!visited.has(`${nr},${c}`)) candidates.push([nr, c]);
        }
      } else {
        for (let nc = 0; nc < this.size; nc++) {
          if (!visited.has(`${r},${nc}`)) candidates.push([r, nc]);
        }
      }
      if (candidates.length === 0) break;
      const [nr, nc] = candidates[Math.floor(Math.random() * candidates.length)];
      r = nr;
      c = nc;
      pathCoords.push([r, c]);
      visited.add(`${r},${c}`);
    }

    this.guaranteedPath = pathCoords;
    const guaranteedSeq = pathCoords.map(([pr, pc]) => this.matrix[pr][pc]);

    const d1 = guaranteedSeq.slice(0, 2);
    const d2 = guaranteedSeq.slice(1, 4).length >= 3
      ? guaranteedSeq.slice(1, 4)
      : [this.randomHex(), this.randomHex(), this.randomHex()];
    const d3 = guaranteedSeq.slice(0, 4).length >= 4
      ? guaranteedSeq.slice(0, 4)
      : [this.randomHex(), this.randomHex(), this.randomHex(), this.randomHex()];

    const mult = difficulty === "blackwall" ? 1.6 : difficulty === "corp" ? 1.2 : 1.0;
    const customNames = this.linkedContract?.daemonLabels || [
      "ICEPICK_V1 // EXTRACCIÓN",
      "DATAMINE_V2 // SIFÓN €$",
      "ROOT_OVERRIDE // CONTROL TOTAL"
    ];

    this.daemons = [
      {
        id: "D1",
        name: customNames[0],
        seq: d1,
        rewardEddies: Math.round(450 * mult),
        rewardXp: Math.round(40 * mult),
        solved: false
      },
      {
        id: "D2",
        name: customNames[1],
        seq: d2,
        rewardEddies: Math.round(950 * mult),
        rewardXp: Math.round(75 * mult),
        solved: false
      },
      {
        id: "D3",
        name: customNames[2],
        seq: d3,
        rewardEddies: Math.round(1650 * mult),
        rewardXp: Math.round(130 * mult),
        solved: false
      }
    ];

    this.usedCells.clear();
    this.buffer = [];
    this.currentAxis = "row";
    this.activeIndex = 0;
    this.timeLeft = this.baseTime;
    this.started = false;
    this.finished = false;

    this.render();
  }

  isCellSelectable(r, c) {
    if (this.finished) return false;
    if (this.usedCells.has(`${r},${c}`)) return false;
    if (this.currentAxis === "row") return r === this.activeIndex;
    return c === this.activeIndex;
  }

  selectCell(r, c) {
    if (!this.isCellSelectable(r, c)) return;

    if (!this.started) {
      this.started = true;
      this.startTimer();
    }

    const code = this.matrix[r][c];
    this.usedCells.add(`${r},${c}`);
    this.buffer.push(code);

    if (window.NetrunnerAudio) {
      window.NetrunnerAudio.breachSelect(this.buffer.length);
    }

    if (this.currentAxis === "row") {
      this.currentAxis = "col";
      this.activeIndex = c;
    } else {
      this.currentAxis = "row";
      this.activeIndex = r;
    }

    this.evaluateDaemons();

    const allSolved = this.daemons.every(d => d.solved);
    const bufferFull = this.buffer.length >= this.maxBuffer;
    const hasNextMove = this.hasAvailableMoves();

    if (allSolved || bufferFull || !hasNextMove) {
      this.finishGame();
    } else {
      this.render();
    }
  }

  hasAvailableMoves() {
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        if (this.isCellSelectable(r, c)) return true;
      }
    }
    return false;
  }

  sequenceMatchesBuffer(seq) {
    if (this.buffer.length < seq.length) return false;
    for (let i = 0; i <= this.buffer.length - seq.length; i++) {
      let ok = true;
      for (let j = 0; j < seq.length; j++) {
        if (this.buffer[i + j] !== seq[j]) {
          ok = false;
          break;
        }
      }
      if (ok) return true;
    }
    return false;
  }

  evaluateDaemons() {
    this.daemons.forEach(d => {
      if (!d.solved && this.sequenceMatchesBuffer(d.seq)) {
        d.solved = true;
      }
    });
  }

  startTimer() {
    this.stopTimer();
    this.timerInterval = setInterval(() => {
      this.timeLeft = Math.max(0, +(this.timeLeft - 0.1).toFixed(1));
      const timerEl = document.getElementById("breach-timer");
      if (timerEl) {
        timerEl.textContent = `${this.timeLeft.toFixed(1)}s`;
        timerEl.className = this.timeLeft <= 8 ? "red" : "yellow";
      }
      if (this.timeLeft <= 0) {
        this.finishGame(true);
      }
    }, 100);
  }

  stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  finishGame(timedOut = false) {
    if (this.finished) return;
    this.finished = true;
    this.stopTimer();

    const solvedDaemons = this.daemons.filter(d => d.solved);
    const totalEddies = solvedDaemons.reduce((acc, d) => acc + d.rewardEddies, 0);
    const totalXp = solvedDaemons.reduce((acc, d) => acc + d.rewardXp, 0);

    if (solvedDaemons.length > 0) {
      if (window.NetrunnerAudio) window.NetrunnerAudio.success();
    } else {
      if (window.NetrunnerAudio) window.NetrunnerAudio.error();
    }

    this.render(timedOut);

    if (typeof this.callbacks.onComplete === "function") {
      this.callbacks.onComplete({
        success: solvedDaemons.length > 0,
        solvedCount: solvedDaemons.length,
        totalDaemons: this.daemons.length,
        eddies: totalEddies,
        xp: totalXp,
        linkedContract: this.linkedContract
      });
    }
  }

  bindDelegatedEvents(matrixEl) {
    if (this.delegatedBound) return;
    this.delegatedBound = true;
    matrixEl.addEventListener("click", (e) => {
      const cell = e.target.closest(".hex-cell[data-r]");
      if (!cell) return;
      const r = Number(cell.dataset.r);
      const c = Number(cell.dataset.c);
      this.selectCell(r, c);
    });
  }

  render(timedOut = false) {
    const matrixEl = document.getElementById("breach-matrix");
    const bufferEl = document.getElementById("breach-buffer");
    const daemonsEl = document.getElementById("breach-daemons");
    const timerEl = document.getElementById("breach-timer");
    const axisEl = document.getElementById("breach-axis");
    const stateEl = document.getElementById("breach-state-label");
    const hintEl = document.getElementById("breach-hint");
    const resultEl = document.getElementById("breach-result-box");
    const bufCountEl = document.getElementById("buffer-count");
    const bufMaxEl = document.getElementById("buffer-max");

    if (!matrixEl) return;
    this.bindDelegatedEvents(matrixEl);

    timerEl.textContent = `${this.timeLeft.toFixed(1)}s`;
    axisEl.textContent = this.currentAxis === "row"
      ? `FILA ${this.activeIndex + 1}`
      : `COLUMNA ${this.activeIndex + 1}`;

    if (this.finished) {
      const won = this.daemons.some(d => d.solved);
      stateEl.textContent = won ? "INTRUSIÓN COMPLETADA" : "BLOQUEO ICE";
      stateEl.className = won ? "green" : "red";
    } else if (this.started) {
      stateEl.textContent = "RASTREO ICE ACTIVO";
      stateEl.className = "yellow";
    } else {
      stateEl.textContent = "EN ESPERA";
      stateEl.className = "cyan";
    }

    matrixEl.style.gridTemplateColumns = `repeat(${this.size}, 1fr)`;
    const frag = document.createDocumentFragment();
    for (let r = 0; r < this.size; r++) {
      for (let c = 0; c < this.size; c++) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "hex-cell";
        cell.dataset.r = r;
        cell.dataset.c = c;
        cell.textContent = this.matrix[r][c];

        if (this.usedCells.has(`${r},${c}`)) {
          cell.classList.add("used");
        } else if (this.isCellSelectable(r, c)) {
          cell.classList.add("selectable");
        }

        frag.appendChild(cell);
      }
    }
    matrixEl.replaceChildren(frag);

    bufCountEl.textContent = this.buffer.length;
    bufMaxEl.textContent = this.maxBuffer;
    const bufFrag = document.createDocumentFragment();
    for (let i = 0; i < this.maxBuffer; i++) {
      const slot = document.createElement("div");
      slot.className = "buffer-slot" + (this.buffer[i] ? " filled" : "");
      slot.textContent = this.buffer[i] || "--";
      bufFrag.appendChild(slot);
    }
    bufferEl.replaceChildren(bufFrag);

    daemonsEl.innerHTML = this.daemons.map(d => {
      const seqHtml = d.seq
        .map(code => `<span class="daemon-code ${d.solved ? "matched" : ""}">${code}</span>`)
        .join("");
      return `
        <div class="daemon-item ${d.solved ? "solved" : ""}">
          <div>
            <div style="font-family:var(--font-mono);font-size:0.82rem;color:${d.solved ? "var(--cp-green)" : "#fff"}">
              ${d.solved ? "✔ " : ""}${d.name}
            </div>
            <div style="font-family:var(--font-mono);font-size:0.74rem;color:var(--cp-yellow)">
              +${d.rewardEddies} €$ • +${d.rewardXp} XP
            </div>
          </div>
          <div class="daemon-seq">${seqHtml}</div>
        </div>
      `;
    }).join("");

    if (this.finished) {
      const solved = this.daemons.filter(d => d.solved);
      const totalE = solved.reduce((a, b) => a + b.rewardEddies, 0);
      const totalX = solved.reduce((a, b) => a + b.rewardXp, 0);
      resultEl.classList.remove("hidden");
      if (solved.length > 0) {
        resultEl.innerHTML = `
          <div class="card-tag" style="color:var(--cp-green)">BREACH EXITOSO // ${solved.length}/${this.daemons.length} DAEMONS CARGADOS</div>
          <p>Recompensa transferida: <strong class="yellow">+€$ ${totalE.toLocaleString()}</strong> y <strong class="cyan">+${totalX} XP</strong>.</p>
        `;
        hintEl.textContent = "Secuencia finalizada. Pulsa 'NUEVA MATRIZ' para iniciar otra intrusión.";
      } else {
        resultEl.innerHTML = `
          <div class="card-tag" style="color:var(--cp-red)">INTRUSIÓN FALLIDA // ${timedOut ? "TIEMPO AGOTADO" : "BÚFER AGOTADO"}</div>
          <p>El ICE cortó la conexión antes de completar ningún Daemon. Reintenta con una nueva matriz.</p>
        `;
        hintEl.textContent = "Conexión terminada por contramedidas ICE.";
      }
    } else {
      resultEl.classList.add("hidden");
      hintEl.innerHTML = `Selecciona un nodo disponible en <strong>${this.currentAxis === "row" ? "FILA " + (this.activeIndex + 1) : "COLUMNA " + (this.activeIndex + 1)}</strong>.`;
    }
  }
}

window.BreachProtocolGame = BreachProtocolGame;
