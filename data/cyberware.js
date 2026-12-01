// data/cyberware.js
// Catálogo estático de mejoras cibernéticas (Ripperdoc Network).
// Incluye las 5 categorías principales: ocular, neural, arms, stealth y reflex.

const CYBERWARE_CATEGORIES = {
  ocular: "IMPLANTES OCULARES",
  neural: "MEJORAS NEURONALES",
  arms: "BRAZOS CIBERNÉTICOS",
  stealth: "SISTEMAS DE CAMUFLAJE",
  reflex: "MEJORAS DE REFLEJOS",
};

const CYBERWARE_DATA = [
  // --- Implantes Oculares ---
  {
    id: "cw_kiroshi_mk1",
    name: "KIROSHI OPTICS MK.1",
    category: "ocular",
    tier: "COMÚN",
    price: 250,
    minLevel: 1,
    description: "Óptica cibernética básica con escáner de vulnerabilidades de red y zoom táctico integrado.",
    stats: {
      hackPower: 10,
      stealth: 5,
      reflex: 0,
      armor: 0,
    },
  },
  {
    id: "cw_kiroshi_oracle",
    name: "KIROSHI 'ORÁCULO' MK.3",
    category: "ocular",
    tier: "ÉPICO",
    price: 950,
    minLevel: 2,
    description: "Matriz óptica de grado corporativo capaz de resaltar nodos ocultos, cámaras y amenazas a través de muros.",
    stats: {
      hackPower: 25,
      stealth: 15,
      reflex: 5,
      armor: 0,
    },
  },

  // --- Mejoras Neuronales ---
  {
    id: "cw_netwatch_coproc",
    name: "COPROCESADOR NETWATCH",
    category: "neural",
    tier: "COMÚN",
    price: 300,
    minLevel: 1,
    description: "Módulo de enlace neuronal que acelera la ejecución de demonios y reduce la latencia de intrusión.",
    stats: {
      hackPower: 15,
      stealth: 0,
      reflex: 5,
      armor: 0,
    },
  },
  {
    id: "cw_raven_cyberdeck",
    name: "CIBERTERMINAL RAVEN MK.4",
    category: "neural",
    tier: "LEGENDARIO",
    price: 1500,
    minLevel: 3,
    description: "Arquitectura neuronal de paralelismo masivo diseñada para penetrar subredes ICE de nivel corporativo.",
    stats: {
      hackPower: 40,
      stealth: 10,
      reflex: 10,
      armor: 0,
    },
  },

  // --- Brazos Cibernéticos ---
  {
    id: "cw_gorilla_arms",
    name: "BRAZOS DE GORILA",
    category: "arms",
    tier: "RARO",
    price: 450,
    minLevel: 1,
    description: "Extremidades reforzadas con fibra de carbono y actuadores hidráulicos para forzar compuertas y blindaje.",
    stats: {
      hackPower: 0,
      stealth: 0,
      reflex: 5,
      armor: 20,
    },
  },
  {
    id: "cw_mantis_blades",
    name: "CUCHILLAS MANTIS ARASAKA",
    category: "arms",
    tier: "ÉPICO",
    price: 1100,
    minLevel: 2,
    description: "Hojas retráctiles de aleación térmica ocultas en los antebrazos para combate letal a corta distancia.",
    stats: {
      hackPower: 0,
      stealth: 5,
      reflex: 20,
      armor: 15,
    },
  },

  // --- Sistemas de Camuflaje ---
  {
    id: "cw_thermal_dampener",
    name: "SUPRESOR DE FIRMA TÉRMICA",
    category: "stealth",
    tier: "COMÚN",
    price: 280,
    minLevel: 1,
    description: "Red subdérmica de disipación que oculta el rastro infrarrojo del Netrunner ante sensores automatizados.",
    stats: {
      hackPower: 5,
      stealth: 15,
      reflex: 0,
      armor: 5,
    },
  },
  {
    id: "cw_optical_camo",
    name: "CAMUFLAJE ÓPTICO ADAPTATIVO",
    category: "stealth",
    tier: "LEGENDARIO",
    price: 1350,
    minLevel: 3,
    description: "Nanofotoreceptores cutáneos que curvan la luz ambiental y vuelven al usuario prácticamente invisible.",
    stats: {
      hackPower: 10,
      stealth: 35,
      reflex: 10,
      armor: 5,
    },
  },

  // --- Mejoras de Reflejos ---
  {
    id: "cw_kerenzikov",
    name: "ACELERADOR KERENZIKOV",
    category: "reflex",
    tier: "RARO",
    price: 400,
    minLevel: 1,
    description: "Potenciador sináptico que dilata la percepción temporal durante maniobras evasivas críticas.",
    stats: {
      hackPower: 0,
      stealth: 5,
      reflex: 18,
      armor: 5,
    },
  },
  {
    id: "cw_sandevistan_mk4",
    name: "SANDEVISTAN DYNALAR MK.4",
    category: "reflex",
    tier: "LEGENDARIO",
    price: 1650,
    minLevel: 3,
    description: "Sistema espinal de sobrecarga neuronal que lleva los reflejos humanos al límite físico del cromo.",
    stats: {
      hackPower: 5,
      stealth: 10,
      reflex: 40,
      armor: 10,
    },
  },
];
