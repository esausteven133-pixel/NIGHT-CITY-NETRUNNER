// js/boot.js
// Pantalla de arranque: diagnóstico animado, barra de progreso y estado de conexión.
// Solo muestra la animación en la primera carga de la sesión (controlado en script.js).

const BOOT_SESSION_KEY = "netrunner_booted_session";

const BOOT_STEPS = [
  "Inicializando kernel NETRUNNER...",
  "Verificando módulos de red...",
  "Escaneando puertos de Night City...",
  "Cargando firmware de implantes...",
  "Sincronizando con la red local...",
  "Sistema listo.",
];

// Pausa asíncrona en milisegundos
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// Cambia el texto y el color del estado de conexión de la barra superior
function setConnectionState(state) {
  const labels = {
    wait: "CONEXIÓN: EN ESPERA",
    connecting: "CONEXIÓN: ESTABLECIENDO...",
    ok: "CONEXIÓN: ESTABLECIDA",
  };
  const el = document.getElementById("connection-status");
  el.textContent = labels[state];
  el.className = "status " + state;
}

// Agrega una línea al registro de diagnóstico y desplaza el scroll al final
function addLine(logEl, text, className = "line") {
  const line = document.createElement("div");
  line.className = className;
  line.textContent = text;
  logEl.appendChild(line);
  logEl.scrollTop = logEl.scrollHeight;
  return line;
}

// Escribe una línea carácter por carácter, como una terminal real
async function typeLine(logEl, text) {
  const line = addLine(logEl, "");
  for (const char of text) {
    line.textContent += char;
    await wait(18);
  }
}

// Ejecuta la secuencia completa de arranque
async function runBoot() {
  const logEl = document.getElementById("boot-log");
  const fill = document.getElementById("progress-fill");
  const percentText = document.getElementById("progress-text");
  const enterBtn = document.getElementById("enter-btn");

  setConnectionState("connecting");
  await wait(500);

  for (let i = 0; i < BOOT_STEPS.length; i++) {
    await typeLine(logEl, "> " + BOOT_STEPS[i]);

    const percent = Math.round(((i + 1) / BOOT_STEPS.length) * 100);
    fill.style.width = percent + "%";
    percentText.textContent = percent + "%";

    // Pausa irregular para que el arranque parezca real
    await wait(200 + Math.random() * 400);
    addLine(logEl, "  [OK]", "line ok");
  }

  setConnectionState("ok");
  enterBtn.hidden = false;
  enterBtn.classList.add("appear");
}
