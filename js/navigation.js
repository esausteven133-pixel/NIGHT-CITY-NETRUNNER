// js/navigation.js
// Navegación entre los 6 módulos principales del dashboard con transiciones.

// Muestra un módulo y oculta los demás
function showModule(name) {
  // Marca el botón activo del menú
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.module === name);
  });

  const panels = {
    profile: document.getElementById("module-profile"),
    terminal: document.getElementById("module-terminal"),
    missions: document.getElementById("module-missions"),
    inventory: document.getElementById("module-inventory"),
    database: document.getElementById("module-database"),
    map: document.getElementById("module-map"),
  };

  // Oculta todos los paneles antes de mostrar el elegido
  Object.values(panels).forEach((panel) => {
    panel.hidden = true;
  });

  let visible = panels[name] || panels.profile;

  if (name === "profile") {
    renderProfile();
  } else if (name === "missions") {
    renderMissions();
  } else if (name === "inventory") {
    renderCyberware();
  } else if (name === "database") {
    renderDatabase();
  } else if (name === "map") {
    renderMap();
  }

  visible.hidden = false;

  // Reinicia la animación de entrada del panel visible
  visible.classList.remove("module");
  void visible.offsetWidth;
  visible.classList.add("module");

  if (name === "terminal") {
    focusTerminal();
  }
}

// Conecta el menú y muestra el perfil como módulo inicial
function initNavigation() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => showModule(btn.dataset.module));
  });

  showModule("profile");
}
