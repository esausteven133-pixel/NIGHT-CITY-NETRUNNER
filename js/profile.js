// js/profile.js
// User Profile: muestra y edita los datos del Netrunner.
// Todos los valores se leen de gameState y los cambios se guardan con saveGame().

const MAX_LEVEL = 50;
const MIN_NAME_LENGTH = 3;

// XP necesaria para pasar al siguiente nivel: 100 XP por cada nivel actual
function xpForNextLevel(level) {
  return 100 * level;
}

// Acredita Eurodólares, reputación y XP, gestionando subidas de nivel automáticas
function grantRewards({ money = 0, xp = 0, reputation = 0 }) {
  const previousLevel = gameState.level;

  gameState.money += money;
  gameState.reputation += reputation;
  gameState.xp += xp;

  while (gameState.level < MAX_LEVEL && gameState.xp >= xpForNextLevel(gameState.level)) {
    gameState.xp -= xpForNextLevel(gameState.level);
    gameState.level += 1;
  }

  if (gameState.level >= MAX_LEVEL) {
    gameState.xp = 0;
  }

  renderProfile();

  return {
    leveledUp: gameState.level > previousLevel,
    newLevel: gameState.level,
  };
}

// Actualiza todos los valores visibles del perfil
function renderProfile() {
  const completed = Object.values(gameState.missions).filter((s) => s === "completed").length;
  const needed = xpForNextLevel(gameState.level);
  const percent = gameState.level >= MAX_LEVEL
    ? 100
    : Math.min(100, Math.round((gameState.xp / needed) * 100));

  document.getElementById("name-input").value = gameState.netrunnerName;
  document.getElementById("level-value").textContent = gameState.level;
  document.getElementById("rep-value").textContent = gameState.reputation;
  document.getElementById("money-value").textContent = `ED$ ${gameState.money}`;
  document.getElementById("xp-text").textContent =
    gameState.level >= MAX_LEVEL ? "NIVEL MÁXIMO" : `${gameState.xp} / ${needed} XP`;
  document.getElementById("xp-fill").style.width = percent + "%";
  document.getElementById("missions-done").textContent = completed;
  document.getElementById("implants-equipped").textContent =
    `${gameState.equipped.length} / 5 (${gameState.inventory.length} adquiridos)`;
  document.getElementById("version-info").textContent =
    `${typeof APP_VERSION !== "undefined" ? "Versión " + APP_VERSION : ""}`;
}

// Valida y guarda el nuevo nombre de Netrunner
function saveName() {
  const input = document.getElementById("name-input");
  const feedback = document.getElementById("name-feedback");
  const name = input.value.trim();

  if (name.length < MIN_NAME_LENGTH) {
    feedback.textContent = `El nombre debe tener al menos ${MIN_NAME_LENGTH} caracteres.`;
    feedback.className = "feedback error";
    return;
  }

  gameState.netrunnerName = name;
  saveGame();
  renderProfile();
  feedback.textContent = "Nombre actualizado.";
  feedback.className = "feedback ok";
}

// Borra la partida completa y vuelve a mostrar el arranque
function resetProfile() {
  if (!confirm("¿Borrar toda la partida y empezar de nuevo?")) {
    return;
  }
  resetGame();
  sessionStorage.removeItem(BOOT_SESSION_KEY);
  location.reload();
}

// Conecta los botones del perfil. Se llama una sola vez.
function initProfile() {
  document.getElementById("save-name-btn").addEventListener("click", saveName);
  document.getElementById("name-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      saveName();
    }
  });
  document.getElementById("reset-btn").addEventListener("click", resetProfile);
}
