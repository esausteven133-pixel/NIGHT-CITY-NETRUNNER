// js/terminal.js
// Netrunner Terminal: campo de comandos con historial y respuestas en pantalla.
// Cada comando lee gameState y los catálogos de data/ directamente.

const HISTORY_LIMIT = 50;
const commandHistory = [];
let historyPosition = -1; // -1 significa "sin navegar por el historial"

function getOutput() {
  return document.getElementById("terminal-output");
}

function getInput() {
  return document.getElementById("terminal-input");
}

// Agrega una línea a la salida. El tipo define el color (title, info, echo, warn, error).
function printLine(text, type = "") {
  const output = getOutput();
  const line = document.createElement("div");
  line.className = `term-line ${type}`.trim();
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

function printLines(lines, type = "") {
  lines.forEach((text) => printLine(text, type));
}

// Tabla de comandos. Para agregar uno nuevo basta con añadir una entrada aquí.
const COMMANDS = {
  "help": {
    description: "Lista los comandos disponibles.",
    run() {
      printLine("COMANDOS DISPONIBLES", "title");
      Object.entries(COMMANDS).forEach(([name, cmd]) => {
        printLine(`  ${name.padEnd(16)} ${cmd.description}`, "info");
      });
    },
  },

  "scan city": {
    description: "Escanea los distritos de Night City y su nivel de peligro.",
    run() {
      printLine("Iniciando escaneo satelital de Night City...", "warn");
      if (typeof DISTRICTS_DATA !== "undefined" && DISTRICTS_DATA.length > 0) {
        DISTRICTS_DATA.forEach((district, index) => {
          printLine(
            `  [${index + 1}] ${district.name.padEnd(15)} PELIGRO: ${district.dangerLevel.padEnd(8)} (${district.faction})`,
            district.dangerClass === "extrema" ? "error" : "info"
          );
        });
        printLine("Escaneo completado. Consulta el módulo MAPA o EXPEDIENTES para más detalles.", "info");
      } else {
        printLine("Error al leer la telemetría de distritos.", "error");
      }
    },
  },

  "show profile": {
    description: "Muestra el perfil del Netrunner.",
    run() {
      const completed = Object.values(gameState.missions).filter((s) => s === "completed").length;
      printLine("PERFIL DEL NETRUNNER", "title");
      printLines([
        `  Nombre:       ${gameState.netrunnerName}`,
        `  Nivel:        ${gameState.level}`,
        `  XP:           ${gameState.xp}`,
        `  Reputación:   ${gameState.reputation}`,
        `  Eurodólares:  ED$ ${gameState.money}`,
        `  Contratos:    ${completed} completados`,
        `  Cyberware:    ${gameState.equipped.length} equipados / ${gameState.inventory.length} adquiridos`,
      ], "info");
    },
  },

  "show missions": {
    description: "Muestra el estado de los contratos del Fixer.",
    run() {
      if (typeof MISSIONS_DATA === "undefined" || MISSIONS_DATA.length === 0) {
        printLine("No hay contratos registrados.", "warn");
        return;
      }
      const labels = {
        available: "[DISPONIBLE]",
        active: "[EN CURSO]  ",
        completed: "[COMPLETADA]",
      };
      printLine("CONTRATOS DEL FIXER", "title");
      MISSIONS_DATA.forEach((mission) => {
        const status = gameState.missions[mission.id] || "available";
        const tag = labels[status] || status;
        printLine(
          `  ${tag} ${mission.title.padEnd(26)} ED$ ${mission.rewards.money} | +${mission.rewards.xp} XP`,
          status === "completed" ? "info" : "warn"
        );
      });
    },
  },

  "show inventory": {
    description: "Muestra el cyberware del Netrunner.",
    run() {
      if (gameState.inventory.length === 0) {
        printLine("Inventario vacío. Visita el módulo CYBERWARE para adquirir mejoras.", "warn");
        return;
      }
      printLine("CYBERWARE DEL NETRUNNER", "title");
      gameState.inventory.forEach((id) => {
        const equipped = gameState.equipped.includes(id);
        const implant = typeof CYBERWARE_DATA !== "undefined"
          ? CYBERWARE_DATA.find((item) => item.id === id)
          : null;
        const label = implant ? implant.name : id;
        const slot = implant ? CYBERWARE_CATEGORIES[implant.category] : "";
        printLine(
          `  ${equipped ? "[EQUIPADO]  " : "[EN ALMACÉN]"} ${label.padEnd(28)} ${slot}`,
          equipped ? "info" : "warn"
        );
      });

      if (typeof getEquippedCyberwareStats === "function") {
        const stats = getEquippedCyberwareStats();
        printLine(
          `  BONOS ACTIVOS -> HACK +${stats.hackPower} | SIGILO +${stats.stealth} | REFLEJOS +${stats.reflex} | BLINDAJE +${stats.armor}`,
          "info"
        );
      }
    },
  },

  "system status": {
    description: "Muestra el estado técnico del sistema.",
    run() {
      const connection = document.getElementById("connection-status").textContent.replace("CONEXIÓN: ", "");
      const saveSize = JSON.stringify(gameState).length;
      const dbCount = typeof DATABASE_ENTRIES !== "undefined" ? DATABASE_ENTRIES.length : 0;
      printLine("ESTADO DEL SISTEMA", "title");
      printLines([
        `  Versión:      ${APP_VERSION}`,
        `  Conexión:     ${connection}`,
        `  Expedientes:  ${dbCount} archivos clasificados indexados`,
        `  Partida:      ${saveSize} caracteres en LocalStorage`,
        `  Sonido:       ${gameState.settings.sound ? "ACTIVADO" : "DESACTIVADO"}`,
      ], "info");
    },
  },

  "clear": {
    description: "Limpia la pantalla de la terminal.",
    run() {
      getOutput().innerHTML = "";
    },
  },
};

// Interpreta una línea escrita por el usuario
function executeCommand(raw) {
  const text = raw.trim();
  printLine(`netrunner@night-city:~$ ${text}`, "echo");

  if (!text) {
    return;
  }

  // Guarda el comando en el historial, sin repetir el último
  if (commandHistory[commandHistory.length - 1] !== text) {
    commandHistory.push(text);
    if (commandHistory.length > HISTORY_LIMIT) {
      commandHistory.shift();
    }
  }
  historyPosition = -1;

  // Normaliza espacios y mayúsculas para que "SHOW   Profile" también funcione
  const key = text.toLowerCase().replace(/\s+/g, " ");
  const command = COMMANDS[key];

  if (command) {
    command.run();
  } else {
    printLine(`Comando no reconocido: "${text}". Escribe help para ver la lista.`, "error");
  }
}

// Teclado: Enter ejecuta, flechas recorren el historial
function handleKey(event) {
  const input = getInput();

  if (event.key === "Enter") {
    executeCommand(input.value);
    input.value = "";
  } else if (event.key === "ArrowUp") {
    event.preventDefault();
    if (commandHistory.length === 0) {
      return;
    }
    historyPosition = historyPosition === -1
      ? commandHistory.length - 1
      : Math.max(0, historyPosition - 1);
    input.value = commandHistory[historyPosition];
  } else if (event.key === "ArrowDown") {
    event.preventDefault();
    if (historyPosition === -1) {
      return;
    }
    historyPosition++;
    if (historyPosition >= commandHistory.length) {
      historyPosition = -1;
      input.value = "";
    } else {
      input.value = commandHistory[historyPosition];
    }
  }
}

// Coloca el cursor en la terminal cuando se muestra el módulo
function focusTerminal() {
  getInput().focus();
}

// Conecta el teclado y muestra el mensaje de bienvenida. Se llama una sola vez.
function initTerminal() {
  getInput().addEventListener("keydown", handleKey);
  document.getElementById("module-terminal").addEventListener("click", focusTerminal);

  printLine(`NIGHT CITY // NETRUNNER - Terminal v${APP_VERSION}`, "title");
  printLine("Conexión segura establecida. Escribe help para comenzar.", "info");
}
