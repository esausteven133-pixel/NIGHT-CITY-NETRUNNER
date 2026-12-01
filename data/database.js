window.NETRUNNER_DATA = {
  districts: {
    watson: {
      id: "watson",
      name: "Watson",
      subtitle: "Zona Industrial y Kabuki Market",
      threat: "MEDIA-ALTA",
      faction: "Maelstrom / Tyger Claws",
      netNodes: 14,
      description: "Antiguo centro corporativo convertido en un laberinto denso de mercados negros, clínicas ripperdoc clandestinas y fábricas tomadas por Maelstrom.",
      coords: { x: 345, y: 115 }
    },
    westbrook: {
      id: "westbrook",
      name: "Westbrook",
      subtitle: "Japantown & North Oak",
      threat: "MEDIA",
      faction: "Tyger Claws",
      netNodes: 19,
      description: "Distrito de neón, entretenimiento de lujo y mansiones corporativas en las colinas de North Oak. Controlado en las sombras por los Tyger Claws.",
      coords: { x: 585, y: 215 }
    },
    "city-center": {
      id: "city-center",
      name: "City Center",
      subtitle: "Corpo Plaza & Downtown",
      threat: "EXTREMA (ICE MILITAR)",
      faction: "Arasaka / Militech / NetWatch",
      netNodes: 32,
      description: "El corazón financiero más fortificado de Night City. Sus subredes están protegidas por ICE negro de grado militar y patrullas constantes de NetWatch.",
      coords: { x: 365, y: 242 }
    },
    heywood: {
      id: "heywood",
      name: "Heywood",
      subtitle: "The Glen & Vista del Rey",
      threat: "MEDIA",
      faction: "Valentinos",
      netNodes: 12,
      description: "Contrastes marcados entre rascacielos gubernamentales en The Glen y barrios controlados por los Valentinos bajo la tutela del Padre Ibarra.",
      coords: { x: 355, y: 362 }
    },
    "santo-domingo": {
      id: "santo-domingo",
      name: "Santo Domingo",
      subtitle: "Arroyo & Rancho Coronado",
      threat: "MEDIA-ALTA",
      faction: "6th Street",
      netNodes: 16,
      description: "Centro energético e industrial que alimenta toda la metrópoli. Sus plantas eléctricas y subestaciones son blancos frecuentes de sabotaje netrunner.",
      coords: { x: 580, y: 382 }
    },
    pacifica: {
      id: "pacifica",
      name: "Pacifica",
      subtitle: "Coastview & Zona de Combate",
      threat: "CRÍTICA",
      faction: "Voodoo Boys",
      netNodes: 24,
      description: "Complejo turístico abandonado tras el colapso inversor. Territorio de los Voodoo Boys, expertos en infiltrar la Red Antigua más allá del Blackwall.",
      coords: { x: 275, y: 482 }
    },
    badlands: {
      id: "badlands",
      name: "Badlands",
      subtitle: "Perímetro Desértico & Convoyes",
      threat: "ALTA",
      faction: "Aldecaldos / Wraiths",
      netNodes: 7,
      description: "Extensión árida que rodea Night City, plagada de torres de retransmisión satelital, convoyes corporativos y campamentos nómadas.",
      coords: { x: 685, y: 485 }
    }
  },

  netAccessPoints: [
    { id: "NET-W01", name: "Nodo Kabuki Sub-04", district: "watson", x: 315, y: 125, security: "ICE Nivel 2" },
    { id: "NET-CC1", name: "Backbone Corpo Plaza", district: "city-center", x: 385, y: 205, security: "ICE Militar" },
    { id: "NET-WB2", name: "Relay Clouds Japantown", district: "westbrook", x: 545, y: 235, security: "ICE Nivel 3" },
    { id: "NET-SD3", name: "Subestación Arroyo Grid", district: "santo-domingo", x: 530, y: 340, security: "ICE Nivel 2" },
    { id: "NET-PF9", name: "Estación GIM Blackwall", district: "pacifica", x: 240, y: 445, security: "Daemon Voodoo" },
    { id: "NET-BL5", name: "Antena Satelital Jackson", district: "badlands", x: 725, y: 220, security: "ICE Nómada" }
  ],

  contracts: [
    {
      id: "CNT-01",
      title: "Fantasma en Kabuki",
      fixer: "Regina Jones",
      district: "watson",
      difficulty: "Fácil",
      iceProfile: "basic",
      daemonLabels: ["PING_SUBRED // RASTREO", "LLAVE_KABUKI // EXTRACCIÓN", "PURGA_BUCLE // LIBERACIÓN"],
      reward: 1800,
      xp: 120,
      cred: 8,
      coords: { x: 300, y: 105 },
      briefing: "Un netrunner novato quedó atrapado en un bucle de retroalimentación dentro de un servidor local de Kabuki. Extrae su llave de cifrado antes de que Maelstrom lo desconecte."
    },
    {
      id: "CNT-02",
      title: "Sifón de Nóminas Tyger",
      fixer: "Wakako Okada",
      district: "westbrook",
      difficulty: "Media",
      iceProfile: "corp",
      daemonLabels: ["BYPASS_PACHINKO // ACCESO", "SIFÓN_CUENTAS // €$ TRANSFER", "BORRADO_LOGS // SIGILO"],
      reward: 2600,
      xp: 180,
      cred: 12,
      coords: { x: 565, y: 175 },
      briefing: "Infíltrate en la contabilidad clandestina de un pachinko en Japantown y desvía los fondos retenidos a comerciantes locales."
    },
    {
      id: "CNT-03",
      title: "Protocolo Cero: Arasaka",
      fixer: "Rogue Amendiares",
      district: "city-center",
      difficulty: "Letal",
      iceProfile: "blackwall",
      daemonLabels: ["SPOOF_CREDENCIAL // OMEGA", "DESENCRIPTAR_NÚCLEO // PLANOS", "CONTRA_ICE_NEGRO // ESCAPE"],
      reward: 5200,
      xp: 350,
      cred: 25,
      coords: { x: 345, y: 215 },
      briefing: "Encargo de élite desde el Afterlife. Penetra un nodo blindado de contrainteligencia de Arasaka y descarga los planos de un prototipo de cyberdeck."
    },
    {
      id: "CNT-04",
      title: "Plegaria de Silicio",
      fixer: "Padre Ibarra",
      district: "heywood",
      difficulty: "Media",
      iceProfile: "corp",
      daemonLabels: ["INTERCEPTAR_CONVOY // ENLACE", "VOLCADO_ARCHIVOS // PRUEBAS", "FANTASMA_RED // SIN RASTRO"],
      reward: 2300,
      xp: 160,
      cred: 11,
      coords: { x: 330, y: 330 },
      briefing: "Un convoy político cruza Vista del Rey con pruebas incriminatorias almacenadas en un servidor portátil. Intercepta la señal sin dejar rastro."
    },
    {
      id: "CNT-05",
      title: "Apagón en Arroyo",
      fixer: "Muamar 'El Capitán' Reyes",
      district: "santo-domingo",
      difficulty: "Media",
      iceProfile: "corp",
      daemonLabels: ["DIAGNÓSTICO_FALSO // TURBINAS", "SOBRECARGA_CONTROLADA // RED", "VENTANA_EXTRACCIÓN // 120s"],
      reward: 2900,
      xp: 200,
      cred: 14,
      coords: { x: 555, y: 330 },
      briefing: "Inyecta un daemon de diagnóstico falso en la central termoeléctrica de Santo Domingo para cubrir la extracción de un cargamento médico."
    },
    {
      id: "CNT-06",
      title: "Ecos del Blackwall",
      fixer: "Mr. Hands",
      district: "pacifica",
      difficulty: "Difícil",
      iceProfile: "blackwall",
      daemonLabels: ["SONDEO_GIM // FIRMA VOODOO", "AISLAR_BRECHA // CORTAFUEGOS", "SELLAR_PUERTO // BLACKWALL"],
      reward: 4100,
      xp: 280,
      cred: 20,
      coords: { x: 265, y: 445 },
      briefing: "Alguien está sondeando brechas antiguas cerca del Grand Imperial Mall. Identifica la firma de red y sella el puerto de enlace."
    },
    {
      id: "CNT-07",
      title: "Telemetría Nómada",
      fixer: "Dakota Smith",
      district: "badlands",
      difficulty: "Fácil",
      iceProfile: "basic",
      daemonLabels: ["ENLACE_ANTENA // JACKSON", "BUCLE_SENSORES // DRONES", "APAGÓN_RADAR // PERÍMETRO"],
      reward: 2100,
      xp: 140,
      cred: 10,
      coords: { x: 725, y: 320 },
      briefing: "Militech desplegó drones de reconocimiento en el perímetro este. Hackea la torre de enlace para cegar sus sensores durante dos horas."
    }
  ],

  cyberware: [
    {
      id: "CW-01",
      name: "Militech Paraline Mk.1",
      slot: "Cyberdeck",
      rarity: "Común",
      price: 0,
      ramBonus: 0,
      bufferBonus: 0,
      timeBonus: 0,
      stats: { hacking: 10, stealth: 4, reflexes: 2, armor: 0 },
      perk: "Búfer base de 5 ranuras en Breach Protocol.",
      description: "Cyberdeck estándar de arranque con ranuras básicas para quickhacks de reconocimiento."
    },
    {
      id: "CW-02",
      name: "Arasaka Shadow Mk.4",
      slot: "Cyberdeck",
      rarity: "Épico",
      price: 3200,
      ramBonus: 4,
      bufferBonus: 1,
      timeBonus: 2,
      stats: { hacking: 24, stealth: 16, reflexes: 4, armor: 0 },
      perk: "+1 ranura extra en Búfer Breach (6 total) y +2s ICE.",
      description: "Optimizado para intrusiones silenciosas y reducción de rastreo ICE en subredes corporativas."
    },
    {
      id: "CW-03",
      name: "NetWatch Netdriver Mk.5",
      slot: "Cyberdeck",
      rarity: "Legendario",
      price: 5500,
      ramBonus: 8,
      bufferBonus: 2,
      timeBonus: 4,
      stats: { hacking: 36, stealth: 20, reflexes: 8, armor: 2 },
      perk: "+2 ranuras extra en Búfer Breach (7 total) y +4s ICE.",
      description: "Hardware confiscado de grado NetWatch capaz de ejecutar múltiples daemons simultáneos a velocidad extrema."
    },
    {
      id: "CW-04",
      name: "Ópticos Kiroshi Mk.1",
      slot: "Ópticos",
      rarity: "Común",
      price: 0,
      ramBonus: 0,
      bufferBonus: 0,
      timeBonus: 0,
      stats: { hacking: 4, stealth: 6, reflexes: 4, armor: 0 },
      perk: "Resaltado básico de nodos de red.",
      description: "Implante ocular clásico con interfaz de escaneo táctico y zoom digital."
    },
    {
      id: "CW-05",
      name: "Kiroshi 'Oráculo' Mk.3",
      slot: "Ópticos",
      rarity: "Raro",
      price: 2100,
      ramBonus: 2,
      bufferBonus: 0,
      timeBonus: 3,
      stats: { hacking: 12, stealth: 14, reflexes: 10, armor: 0 },
      perk: "+3s en Breach Protocol y detección avanzada de vulnerabilidades.",
      description: "Sensor multiespectral avanzado con análisis predictivo de rutas de datos."
    },
    {
      id: "CW-06",
      name: "Coprocesador Ex-Disk",
      slot: "Corteza Frontal",
      rarity: "Raro",
      price: 2400,
      ramBonus: 4,
      bufferBonus: 0,
      timeBonus: 6,
      stats: { hacking: 18, stealth: 6, reflexes: 4, armor: 0 },
      perk: "+6 segundos adicionales en el temporizador de Breach Protocol.",
      description: "Expande la memoria neuronal dedicada al cálculo de matrices criptográficas."
    },
    {
      id: "CW-07",
      name: "Acelerador Sináptico Biodyne",
      slot: "Corteza Frontal",
      rarity: "Legendario",
      price: 4600,
      ramBonus: 6,
      bufferBonus: 1,
      timeBonus: 10,
      stats: { hacking: 28, stealth: 10, reflexes: 14, armor: 0 },
      perk: "+10 segundos ICE y +1 ranura extra en Breach Protocol.",
      description: "Dilata la percepción temporal del netrunner durante secuencias críticas de hackeo."
    },
    {
      id: "CW-08",
      name: "Kerenzikov Táctico",
      slot: "Sistema Nervioso",
      rarity: "Raro",
      price: 1900,
      ramBonus: 0,
      bufferBonus: 0,
      timeBonus: 2,
      stats: { hacking: 2, stealth: 10, reflexes: 22, armor: 4 },
      perk: "+2s en Breach Protocol y reflejos tácticos potenciados.",
      description: "Reflejos potenciados que permiten maniobrar en entornos hostiles mientras se mantiene enlace de red."
    },
    {
      id: "CW-09",
      name: "Piel Subdérmica Titán",
      slot: "Blindaje",
      rarity: "Común",
      price: 0,
      ramBonus: 0,
      bufferBonus: 0,
      timeBonus: 0,
      stats: { hacking: 0, stealth: 2, reflexes: 2, armor: 15 },
      perk: "Protección balística y térmica base.",
      description: "Placas dérmicas ligeras que absorben impactos sin sacrificar movilidad."
    },
    {
      id: "CW-10",
      name: "Blindaje Subdérmico Arasaka",
      slot: "Blindaje",
      rarity: "Épico",
      price: 3000,
      ramBonus: 0,
      bufferBonus: 0,
      timeBonus: 0,
      stats: { hacking: 0, stealth: 4, reflexes: 4, armor: 34 },
      perk: "Aislamiento electromagnético contra sobrecargas de red.",
      description: "Tejido compuesto de fibra de carbono y polímero balístico de grado corporativo."
    }
  ],

  database: [
    {
      id: "DB-01",
      title: "Corporación Arasaka",
      category: "Corporaciones",
      threat: "EXTREMA",
      clearance: "NIVEL 5 // OMEGA",
      summary: "Megacorporación japonesa líder en seguridad corporativa, banca y armamento.",
      details: "Fundada por Sasai Arasaka, domina el panorama político y tecnológico de Night City desde su torre en Corpo Plaza. Su división de contrainteligencia emplea los protocolos ICE más letales del mundo y custodia el proyecto Relic."
    },
    {
      id: "DB-02",
      title: "Militech International",
      category: "Corporaciones",
      threat: "ALTA",
      clearance: "NIVEL 4",
      summary: "Gigante estadounidense de manufactura militar y principal rival de Arasaka.",
      details: "Proveedora oficial de armamento pesado, vehículos blindados y cyberware táctico para los NUSA. Mantiene una guerra fría constante por el control de las rutas comerciales de Night City."
    },
    {
      id: "DB-03",
      title: "NetWatch",
      category: "Corporaciones",
      threat: "CRÍTICA (PARA NETRUNNERS)",
      clearance: "NIVEL 5",
      summary: "Agencia global encargada de vigilar la Red y mantener sellado el Blackwall.",
      details: "Creada para contener las inteligencias artificiales rebeldes tras el DataKrash de Rache Bartmoss. Para NetWatch, cualquier netrunner independiente que explore zonas restringidas es una amenaza existencial."
    },
    {
      id: "DB-04",
      title: "Kang Tao",
      category: "Corporaciones",
      threat: "MEDIA-ALTA",
      clearance: "NIVEL 3",
      summary: "Corporación tecnológica china especializada en armas inteligentes con guiado balístico.",
      details: "De rápido crecimiento en el mercado asiático y americano gracias a sus sistemas de puntería inteligente y microprocesadores de enlace neuronal."
    },
    {
      id: "DB-05",
      title: "Voodoo Boys",
      category: "Bandas",
      threat: "CRÍTICA",
      clearance: "NIVEL 5",
      summary: "Colectivo hermético de netrunners de élite asentado en Pacifica.",
      details: "Obsesionados con el Blackwall y las IA de la Red Antigua. Operan subredes propias completamente aisladas del resto de Night City y rara vez confían en mercenarios externos."
    },
    {
      id: "DB-06",
      title: "Maelstrom",
      category: "Bandas",
      threat: "ALTA",
      clearance: "NIVEL 3",
      summary: "Banda obsesionada con la modificación cibernética extrema en Watson.",
      details: "Sus miembros reemplazan gran parte de su anatomía facial y craneal con ópticos múltiples y cromo industrial, rozando continuamente la ciberpsicosis."
    },
    {
      id: "DB-07",
      title: "Tyger Claws",
      category: "Bandas",
      threat: "MEDIA-ALTA",
      clearance: "NIVEL 3",
      summary: "Sindicato criminal que controla Japantown y gran parte de Westbrook.",
      details: "Especializados en extorsión, clubes nocturnos, redes de neurodanza ilegal y motocicletas de alta velocidad. Mantienen vínculos discretos con corporaciones japonesas."
    },
    {
      id: "DB-08",
      title: "Valentinos",
      category: "Bandas",
      threat: "MEDIA",
      clearance: "NIVEL 2",
      summary: "Una de las bandas más numerosas de Heywood, guiada por códigos de honor y tradición.",
      details: "Reconocibles por sus tatuajes dorados, armas personalizadas y fuertes lazos comunitarios en The Glen y Vista del Rey."
    },
    {
      id: "DB-09",
      title: "Rogue Amendiares",
      category: "Fixers",
      threat: "LEYENDA",
      clearance: "NIVEL 4",
      summary: "La fixer más influyente de Night City y propietaria del club Afterlife.",
      details: "Antigua mercenaria legendaria que participó en el asalto a la Torre Arasaka en 2023. Solo asigna los contratos más complejos a operadores con reputación impecable."
    },
    {
      id: "DB-10",
      title: "Wakako Okada",
      category: "Fixers",
      threat: "ALTA",
      clearance: "NIVEL 3",
      summary: "Fixer veterana de Westbrook con décadas de influencia en Japantown.",
      details: "Conoce cada movimiento que ocurre en los callejones de Westbrook. Siempre cumple con los pagos acordados, pero nunca perdona una traición."
    },
    {
      id: "DB-11",
      title: "Alt Cunningham",
      category: "Netrunners",
      threat: "CLASIFICADO",
      clearance: "NIVEL 5 // BLACKWALL",
      summary: "Programadora prodigio y creadora original del programa Soulkiller.",
      details: "Considerada una de las mejores netrunners de la historia. Su conciencia fue separada de su cuerpo por Arasaka y ahora existe como una entidad más allá del Blackwall."
    },
    {
      id: "DB-12",
      title: "Rache Bartmoss",
      category: "Netrunners",
      threat: "HISTÓRICO",
      clearance: "NIVEL 5",
      summary: "El legendario netrunner responsable del DataKrash que destruyó la primera Red.",
      details: "Liberó el virus RABIDS en 2022, infectando el 78% de la infraestructura global y obligando a NetWatch a levantar el Blackwall."
    },
    {
      id: "DB-13",
      title: "Blackwall",
      category: "Tecnología / ICE",
      threat: "EXISTENCIAL",
      clearance: "NIVEL 5 // OMEGA",
      summary: "Cortafuegos autónomo masivo que separa la Red actual de las IA salvajes.",
      details: "Más que un simple muro de software, el Blackwall actúa como una barrera inteligente mantenida por NetWatch. Cruzarlo sin autorización provoca fritura sináptica instantánea."
    },
    {
      id: "DB-14",
      title: "Soulkiller",
      category: "Tecnología / ICE",
      threat: "LETAL",
      clearance: "NIVEL 5",
      summary: "Programa capaz de copiar la psique humana en un engrama digital destruyendo el cerebro.",
      details: "Originalmente diseñado por Alt Cunningham como herramienta de transferencia de conciencia, fue secuestrado y convertido en arma letal por Arasaka."
    },
    {
      id: "DB-15",
      title: "Protocolo ICE Negro",
      category: "Tecnología / ICE",
      threat: "LETAL",
      clearance: "NIVEL 4",
      summary: "Intrusion Countermeasures Electronics diseñado para neutralizar físicamente al intruso.",
      details: "A diferencia del ICE estándar que solo bloquea el acceso, el ICE Negro envía pulsos bioeléctricos inversos a través del cyberdeck del netrunner."
    }
  ]
};
