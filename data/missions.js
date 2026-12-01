// data/missions.js
// Catálogo estático de contratos de Fixers de Night City.
// Separado de la lógica para facilitar agregar más misiones sin tocar el código del módulo.

const MISSIONS_DATA = [
  {
    id: "contract_01",
    title: "EXTRACCIÓN EN KABUKI",
    fixer: "Wakako Okada",
    district: "Watson",
    difficulty: "BAJA",
    description: "Infíltrate en un nodo clandestino de los Tyger Claws en el mercado de Kabuki y extrae un chip con rutas de contrabando antes de que borren el servidor.",
    rewards: {
      money: 350,
      xp: 60,
      reputation: 5,
    },
  },
  {
    id: "contract_02",
    title: "APAGÓN EN NORTHSIDE",
    fixer: "Regina Jones",
    district: "Watson",
    difficulty: "BAJA",
    description: "Sabotea tres repetidores de vigilancia instalados por Maelstrom en los almacenes industriales sin activar las alarmas perimetrales.",
    rewards: {
      money: 500,
      xp: 90,
      reputation: 8,
    },
  },
  {
    id: "contract_03",
    title: "PROTOCOLO FANTASMA",
    fixer: "Padre",
    district: "Heywood",
    difficulty: "MEDIA",
    description: "Intercepta la transmisión encriptada de un convoy de Valentinos en Vista del Rey y entrega las claves de descifrado al contacto del Padre.",
    rewards: {
      money: 850,
      xp: 140,
      reputation: 12,
    },
  },
  {
    id: "contract_04",
    title: "SUBRED CORPO",
    fixer: "Rogue Amendiares",
    district: "City Center",
    difficulty: "ALTA",
    description: "Vulnera el ICE secundario de una terminal financiera de Arasaka en Corpo Plaza y desvía registros de cuentas fantasma sin dejar rastro.",
    rewards: {
      money: 1400,
      xp: 220,
      reputation: 20,
    },
  },
  {
    id: "contract_05",
    title: "CARGA EN LAS BADLANDS",
    fixer: "Dakota Smith",
    district: "Santo Domingo",
    difficulty: "MEDIA",
    description: "Rastrea la baliza de un dron de Militech derribado en la frontera de Arroyo y recupera su módulo de navegación táctica.",
    rewards: {
      money: 950,
      xp: 160,
      reputation: 15,
    },
  },
  {
    id: "contract_06",
    title: "CAJA NEGRA DE PACIFICA",
    fixer: "Mr. Hands",
    district: "Pacifica",
    difficulty: "EXTREMA",
    description: "Accede a una subred aislada de los Voodoo Boys en Coastview y descarga el archivo cifrado sobre un experimento de la Red Negra.",
    rewards: {
      money: 2200,
      xp: 350,
      reputation: 30,
    },
  },
];
