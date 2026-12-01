// js/storage.js
// Único responsable de leer y escribir el progreso en LocalStorage.
// Todos los demás módulos deben llamar a saveGame() después de cambiar gameState.

const STORAGE_KEY = "netrunner_save_v1";

// Guarda el estado actual. Devuelve true si la operación fue exitosa.
function saveGame() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(gameState));
    return true;
  } catch (error) {
    console.error("[NETRUNNER] No se pudo guardar la partida:", error);
    return false;
  }
}

// Carga la partida guardada. Si no existe o está dañada, mantiene el estado por defecto.
function loadGame() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return false;
    }

    const saved = JSON.parse(raw);

    // Mezcla la partida guardada con los valores por defecto.
    // Así, si en una etapa futura se agrega un campo nuevo, las partidas antiguas no fallan.
    gameState = { ...structuredClone(DEFAULT_STATE), ...saved };
    return true;
  } catch (error) {
    console.error("[NETRUNNER] Partida dañada, se usará una nueva:", error);
    return false;
  }
}

// Borra la partida guardada y restablece el estado inicial.
function resetGame() {
  localStorage.removeItem(STORAGE_KEY);
  gameState = structuredClone(DEFAULT_STATE);
}
