window.NetrunnerDiagnostics = {
  runAll(context) {
    const results = [];
    const data = window.NETRUNNER_DATA;

    const countsOk =
      Object.keys(data.districts || {}).length === 7 &&
      (data.netAccessPoints || []).length === 6 &&
      (data.contracts || []).length === 7 &&
      (data.cyberware || []).length === 10 &&
      (data.database || []).length === 15;

    results.push({
      name: "Integridad de Base de Datos & Entidades",
      pass: countsOk,
      detail: countsOk
        ? "7 distritos, 6 nodos NET, 7 contratos, 10 implantes y 15 expedientes verificados."
        : "Discrepancia en el conteo de registros maestros."
    });

    let allMissionsSolvable = true;
    const missionSummary = [];
    const tempStats = context.computeStats();

    data.contracts.forEach(contract => {
      const simGame = new window.BreachProtocolGame();
      simGame.setLinkedContract(contract);
      simGame.generateBoard(tempStats, contract.iceProfile || "corp");

      simGame.guaranteedPath.forEach(([r, c]) => {
        if (!simGame.finished) simGame.selectCell(r, c);
      });
      simGame.stopTimer();

      const solvedCount = simGame.daemons.filter(d => d.solved).length;
      if (solvedCount < 1) allMissionsSolvable = false;
      missionSummary.push(`${contract.id} (${solvedCount}/3 Daemons)`);
    });

    results.push({
      name: "Simulación Funcional de las 7 Misiones (Breach Protocol)",
      pass: allMissionsSolvable,
      detail: allMissionsSolvable
        ? `Todas las misiones generan matrices resolubles: ${missionSummary.join(", ")}.`
        : "Una o más misiones no generaron ruta de intrusión válida."
    });

    const stats = context.computeStats();
    const statsValid = stats.hacking >= 15 && stats.ram >= 16 && typeof stats.bufferBonus === "number";
    results.push({
      name: "Cálculo de Atributos Neuronales & Cyberware",
      pass: statsValid,
      detail: `HACK=${stats.hacking}, SIGILO=${stats.stealth}, REFLEJOS=${stats.reflexes}, BLINDAJE=${stats.armor}, RAM=${stats.ram}GB, Búfer+${stats.bufferBonus}, Tiempo+${stats.timeBonus}s.`
    });

    let storageOk = false;
    try {
      const probeKey = "__netrunner_qa_probe__";
      localStorage.setItem(probeKey, "OK");
      storageOk = localStorage.getItem(probeKey) === "OK";
      localStorage.removeItem(probeKey);
    } catch (_) {
      storageOk = false;
    }

    results.push({
      name: "Persistencia LocalStorage & Respaldo JSON",
      pass: storageOk,
      detail: storageOk
        ? "Lectura/escritura en LocalStorage operativa y serialización JSON lista."
        : "LocalStorage bloqueado por el navegador."
    });

    const audioReady = Boolean(window.NetrunnerAudio && (window.AudioContext || window.webkitAudioContext));
    results.push({
      name: "Motor de Audio Sintetizado (Web Audio API)",
      pass: audioReady,
      detail: audioReady
        ? `Web Audio API disponible (Estado: ${window.NetrunnerAudio.enabled ? "ACTIVO" : "SILENCIADO"}).`
        : "Web Audio API no soportada en este entorno."
    });

    return {
      allPassed: results.every(r => r.pass),
      results
    };
  }
};
