# 🌃 NIGHT CITY // NETRUNNER

> Sistema operativo clandestino inspirado en **Cyberpunk 2077**. Hackea, infiltra y sobrevive en Night City desde tu terminal.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Dependencias](https://img.shields.io/badge/dependencias-0-39FF14)

**🔗 Demo en vivo:** [NIGHT-CITY-NETRUNNER](https://esausteven133-pixel.github.io/NIGHT-CITY-NETRUNNER/)

---

## ✨ Características

| Módulo | Descripción |
|---|---|
| 🏙️ **Centro de Mando** | Contrato prioritario, métricas de carrera y registro de actividad |
| 💻 **Terminal** | Consola interactiva con historial de comandos |
| 📋 **Contratos** | 7 misiones de Fixers de Night City (`CNT-01` a `CNT-07`) |
| 🦾 **Cyberware** | 10 implantes en 5 ranuras, comprables en la clínica Ripperdoc |
| 🗂️ **Base de datos** | 15 expedientes con filtros y buscador instantáneo |
| 🗺️ **Mapa táctico** | Mapa SVG de los 7 distritos con misiones marcadas |
| 🔓 **Breach Protocol** | Minijuego de hackeo con códigos hexadecimales |

Además incluye efectos CRT, sonido sintetizado con Web Audio API y guardado automático del progreso con LocalStorage.

---

## 🚀 Cómo ejecutarlo

**Opción 1: directamente en el navegador**
1. Descarga o clona el repositorio.
2. Abre `index.html` en Chrome, Edge o Firefox.

**Opción 2: con Live Server en VS Code**
1. Abre la carpeta del proyecto en Visual Studio Code.
2. Instala la extensión **Live Server**.
3. Clic derecho sobre `index.html` → **Open with Live Server**.

**Opción 3: en línea**
Visita la [demo en vivo](https://esausteven133-pixel.github.io/NIGHT-CITY-NETRUNNER/).

---

## 🎮 Guía de juego

### Barra superior (HUD global)

| Elemento | Función |
|---|---|
| **Operador / Nivel / Street Cred** | Tu rango actual y barra de experiencia. Subes de nivel cada `Nivel × 200 XP`. |
| **€$ (Fondos)** | Eurodólares disponibles para comprar implantes en la clínica Ripperdoc. |
| **Cyberdeck RAM** | Memoria total, aumentada por los implantes equipados. |
| **⚡ FX: ON/OFF** | Activa o desactiva las animaciones intensivas y las líneas de escaneo CRT. |
| **🔊 SFX: ON/OFF** | Activa o desactiva los efectos de sonido. El deslizador ajusta el volumen. |
| **🧪 QA TEST** | Ejecuta la verificación técnica del sistema y de las 7 misiones. |
| **⬇ JSON / ⬆ JSON** | Descarga tu progreso en un archivo `.json` o restaura uno anterior. |
| **↺ RESET** | Restablece la partida a sus valores iniciales. |

### Los 7 módulos

**01 · DASHBOARD (Centro de Mando)**
Muestra tu contrato activo prioritario, con acceso directo para hackearlo o localizarlo en el mapa. También incluye tus métricas de carrera (contratos completados, intrusiones ganadas, implantes instalados y expedientes) y el registro cronológico de tu actividad.

**02 · TERMINAL (`NET_SHELL`)**
Consola interactiva con historial de comandos. Usa las flechas `↑` y `↓` para recorrerlo.

| Comando | Función |
|---|---|
| `help` | Lista todos los comandos |
| `status` | Muestra el estado del operador |
| `scan` | Escanea la red en busca de objetivos |
| `contracts` | Lista los contratos disponibles |
| `accept <id>` | Marca un contrato como prioritario (ej. `accept CNT-01`) |
| `breach [id]` | Lanza el Breach Protocol de un contrato |
| `db <palabra>` | Busca en la base de datos |
| `map <distrito>` | Muestra la información de un distrito |
| `audio drone` | Reproduce el sonido de drone |
| `fx on\|off` | Activa o desactiva los efectos visuales |
| `test` | Ejecuta la verificación QA |
| `export` | Exporta el progreso |
| `clear` | Limpia la pantalla |

**03 · CONTRATOS (Red de Fixers)**
Siete misiones asignadas por Fixers de Night City, de `CNT-01` a `CNT-07`. Cada tarjeta ofrece tres acciones:
- **ACEPTAR:** marca la misión como prioritaria.
- **HACKEAR (BREACH):** lanza el minijuego vinculado a la misión.
- **INFILTRAR:** completa la misión por vía directa.

**04 · CYBERWARE (Clínica Ripperdoc)**
Compra y equipa 10 implantes distribuidos en 5 ranuras: **Cyberdeck**, **Corteza Frontal**, **Ópticos**, **Sistema Nervioso** y **Blindaje**. Los implantes mejoran tus atributos (**Hacking**, **Sigilo**, **Reflejos** y **Blindaje**), tu RAM, el tamaño del búfer y el tiempo disponible en el Breach Protocol.

**05 · BASE DE DATOS (Archivo Clasificado)**
Enciclopedia con 15 expedientes sobre megacorporaciones, bandas, Fixers, Netrunners y protocolos ICE. Puedes filtrar por categoría o buscar al instante.

**06 · MAPA TÁCTICO**
Mapa vectorial SVG de los 7 distritos de Night City. Haz clic en un distrito o en un marcador de misión para ver su facción dominante, su nivel de amenaza e iniciar una intrusión en el sitio.

**07 · BREACH PROTOCOL (minijuego de hackeo)**

El Breach Protocol es el minijuego principal. Sigue estas reglas:

1. **Inicio:** el temporizador comienza al elegir tu primer código hexadecimal en la **fila 1** iluminada.
2. **Movimiento alterno:** después de elegir un nodo en una fila, tu siguiente movimiento debe ser en la **misma columna**. Luego te moverás en la fila correspondiente, y así sucesivamente.
3. **Objetivo:** encadena dentro de tu búfer las secuencias hexadecimales de los **3 Daemons** objetivo antes de que se agote el tiempo ICE o se llenen las ranuras del búfer.
4. **Recompensa:** si la matriz está vinculada a un contrato, cargar al menos un Daemon completa la misión automáticamente. Recibes las recompensas de cada Daemon y el pago del Fixer.

---

## 🧪 Verificación QA

Para comprobar que el sistema y las 7 misiones funcionan correctamente:
- Pulsa **🧪 QA TEST** en la barra superior, o
- Escribe `test` en el módulo **02 · TERMINAL**.

---

## 🧱 Tecnologías y estructura

Proyecto web sin dependencias externas, construido con HTML5, CSS3 y JavaScript puro.

```
NIGHT-CITY-NETRUNNER/
├── index.html      → Estructura principal de la aplicación
├── script.js       → Lógica principal y coordinación de módulos
├── styles.css      → Estilos, efectos y diseño responsive
├── js/             → Módulos del sistema (terminal, contratos, mapa, etc.)
└── data/           → Datos del juego (misiones, implantes, expedientes y distritos)
```

---

## 👤 Autor

Desarrollado por **[@esausteven133-pixel](https://github.com/esausteven133-pixel)**, **[@SAXSam99](https://github.com/SAXSam99)**, **[@EmiBP15](https://github.com/Emilianobp152007-bot)** &  como proyecto académico de **Ingeniería de Ciencia de Datos e Inteligencia Artificial UPQ**.

---

<p align="center"><i>"Night City nunca duerme. Y tú tampoco deberías."</i></p>
