// js/state.js
// Estado central del jugador. Es la única fuente de verdad de la aplicación:
// todos los módulos leen y modifican este objeto, y solo storage.js lo guarda.

const APP_VERSION = "0.1.0";

// Valores iniciales de una partida nueva
const DEFAULT_STATE = {
  netrunnerName: "NETRUNNER",
  level: 1,
  xp: 0,
  reputation: 0,
  money: 500,        // Eurodólares ficticios (ED$)
  missions: {},      // id de misión -> "available" | "active" | "completed"
  inventory: [],     // ids de implantes comprados
  equipped: [],      // ids de implantes equipados (máx. 1 por categoría)
  settings: { sound: false }
};

// Copia de trabajo del estado. structuredClone evita que se modifique el DEFAULT_STATE original.
let gameState = structuredClone(DEFAULT_STATE);
