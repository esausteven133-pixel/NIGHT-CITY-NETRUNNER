class NetrunnerAudio {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.volume = 0.45;
    this.droneNodes = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  setEnabled(flag) {
    this.enabled = Boolean(flag);
    if (!this.enabled) {
      this.stopDrone();
    }
  }

  setVolume(val0to1) {
    this.volume = Math.max(0, Math.min(1, val0to1));
    if (this.droneNodes && this.ctx) {
      this.droneNodes.gain.gain.setTargetAtTime(this.volume * 0.08, this.ctx.currentTime, 0.05);
    }
  }

  playTone({ freq = 440, endFreq = null, type = "sine", duration = 0.08, gainScale = 0.25, delay = 0 }) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== null) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + duration);
    }

    const peak = Math.max(0.001, this.volume * gainScale);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(peak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.01);
  }

  click() {
    this.playTone({ freq: 880, endFreq: 420, type: "triangle", duration: 0.055, gainScale: 0.28 });
  }

  hover() {
    this.playTone({ freq: 1320, endFreq: 1480, type: "sine", duration: 0.025, gainScale: 0.08 });
  }

  tab() {
    this.playTone({ freq: 340, endFreq: 760, type: "sawtooth", duration: 0.09, gainScale: 0.16 });
  }

  type() {
    const jitter = 680 + Math.random() * 240;
    this.playTone({ freq: jitter, endFreq: jitter * 0.7, type: "square", duration: 0.022, gainScale: 0.07 });
  }

  breachSelect(stepIndex = 0) {
    const base = 520 + stepIndex * 75;
    this.playTone({ freq: base, endFreq: base * 1.18, type: "triangle", duration: 0.09, gainScale: 0.3 });
  }

  scan() {
    this.playTone({ freq: 260, endFreq: 980, type: "sine", duration: 0.24, gainScale: 0.22 });
    this.playTone({ freq: 980, endFreq: 420, type: "sine", duration: 0.22, gainScale: 0.18, delay: 0.24 });
  }

  success() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.playTone({ freq: n, type: "triangle", duration: 0.14, gainScale: 0.28, delay: idx * 0.07 });
    });
  }

  error() {
    this.playTone({ freq: 185, endFreq: 95, type: "sawtooth", duration: 0.22, gainScale: 0.32 });
    this.playTone({ freq: 155, endFreq: 75, type: "sawtooth", duration: 0.25, gainScale: 0.32, delay: 0.14 });
  }

  toggleDrone() {
    if (this.droneNodes) {
      this.stopDrone();
      return false;
    }
    if (!this.enabled) return false;
    this.init();
    if (!this.ctx) return false;

    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(55, this.ctx.currentTime);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(190, this.ctx.currentTime);

    gain.gain.setValueAtTime(this.volume * 0.08, this.ctx.currentTime);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();

    this.droneNodes = { osc, filter, gain };
    return true;
  }

  stopDrone() {
    if (this.droneNodes) {
      try {
        this.droneNodes.osc.stop();
        this.droneNodes.osc.disconnect();
      } catch (_) {}
      this.droneNodes = null;
    }
  }
}

window.NetrunnerAudio = new NetrunnerAudio();
