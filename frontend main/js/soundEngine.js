// Velocity Motors Atelier - Synthetic Engine Acoustics & Haptic Sound Engine
// Uses Web Audio API for zero-dependency real-time supercar sound synthesis

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.isRunning = false;
    this.idleOsc1 = null;
    this.idleOsc2 = null;
    this.noiseNode = null;
    this.gainNode = null;
    this.currentRPM = 900;
    this.targetRPM = 900;
    this.activeType = 'v6-hybrid';
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play subtle luxury switch click
  playClick() {
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(1400, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(350, this.ctx.currentTime + 0.04);
      gain.gain.setValueAtTime(0.08, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.04);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.04);
    } catch (e) {
      // Audio autoplay policy
    }
  }

  // Play gold commission confirmation chime
  playGoldChime() {
    try {
      this.init();
      if (!this.ctx) return;
      const notes = [587.33, 739.99, 880.00, 1174.66]; // D5, F#5, A5, D6
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.07);
        gain.gain.setValueAtTime(0, this.ctx.currentTime + idx * 0.07);
        gain.gain.linearRampToValueAtTime(0.12, this.ctx.currentTime + idx * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.07 + 0.7);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + idx * 0.07);
        osc.stop(this.ctx.currentTime + idx * 0.07 + 0.75);
      });
    } catch (e) {}
  }

  // Start engine idle
  startEngine(soundProfile = 'v6-hybrid', onRpmUpdate) {
    this.init();
    if (!this.ctx) return;
    this.stopEngine();
    this.activeType = soundProfile;
    this.isRunning = true;

    // Base frequencies by engine type
    let baseFreq = 42; // default low rumble
    if (soundProfile === 'flat-6') baseFreq = 48;
    if (soundProfile === 'v12-na') baseFreq = 65;
    if (soundProfile === 'v12-turbo') baseFreq = 58;
    if (soundProfile === 'v10-na') baseFreq = 54;
    if (soundProfile === 'electric-hum') baseFreq = 120;

    // Master gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(0.01, this.ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(0.15, this.ctx.currentTime + 0.3);
    this.masterGain.connect(this.ctx.destination);

    // Oscillator 1 (Crankshaft fundamental)
    this.idleOsc1 = this.ctx.createOscillator();
    this.idleOsc1.type = (soundProfile === 'electric-hum') ? 'sine' : 'sawtooth';
    this.idleOsc1.frequency.setValueAtTime(baseFreq, this.ctx.currentTime);

    // Oscillator 2 (Sub-harmonic pulse)
    this.idleOsc2 = this.ctx.createOscillator();
    this.idleOsc2.type = 'triangle';
    this.idleOsc2.frequency.setValueAtTime(baseFreq * 0.5, this.ctx.currentTime);

    // Filter
    this.filter = this.ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.setValueAtTime(350, this.ctx.currentTime);

    this.idleOsc1.connect(this.filter);
    this.idleOsc2.connect(this.filter);
    this.filter.connect(this.masterGain);

    this.idleOsc1.start();
    this.idleOsc2.start();

    this.currentRPM = (soundProfile === 'electric-hum') ? 0 : 850;
    this.baseFreq = baseFreq;
    this.onRpmUpdate = onRpmUpdate;
  }

  // Rev throttle to high RPM
  revThrottle(targetRpm = 7800) {
    if (!this.isRunning || !this.ctx) {
      this.startEngine(this.activeType);
    }
    const t = this.ctx.currentTime;
    const mult = targetRpm / 900;

    // Pitch ramp up
    this.idleOsc1.frequency.linearRampToValueAtTime(this.baseFreq * mult, t + 0.45);
    this.idleOsc2.frequency.linearRampToValueAtTime(this.baseFreq * 0.5 * mult, t + 0.45);
    this.filter.frequency.linearRampToValueAtTime(1600, t + 0.45);
    this.masterGain.gain.linearRampToValueAtTime(0.28, t + 0.45);

    // Decay back to idle with overrun pops
    setTimeout(() => {
      if (!this.isRunning || !this.ctx) return;
      const decayTime = this.ctx.currentTime;
      this.idleOsc1.frequency.exponentialRampToValueAtTime(this.baseFreq, decayTime + 0.85);
      this.idleOsc2.frequency.exponentialRampToValueAtTime(this.baseFreq * 0.5, decayTime + 0.85);
      this.filter.frequency.exponentialRampToValueAtTime(350, decayTime + 0.85);
      this.masterGain.gain.linearRampToValueAtTime(0.12, decayTime + 0.85);
      this.triggerOverrunPops();
    }, 450);
  }

  triggerOverrunPops() {
    if (!this.ctx || !this.isRunning) return;
    const popCount = Math.floor(Math.random() * 3) + 2;
    for (let i = 0; i < popCount; i++) {
      setTimeout(() => {
        if (!this.ctx || !this.isRunning) return;
        const popOsc = this.ctx.createOscillator();
        const popGain = this.ctx.createGain();
        popOsc.type = 'square';
        popOsc.frequency.setValueAtTime(80 + Math.random() * 60, this.ctx.currentTime);
        popGain.gain.setValueAtTime(0.18, this.ctx.currentTime);
        popGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.05);
        popOsc.connect(popGain);
        popGain.connect(this.ctx.destination);
        popOsc.start();
        popOsc.stop(this.ctx.currentTime + 0.05);
      }, i * 90 + Math.random() * 50);
    }
  }

  stopEngine() {
    if (this.idleOsc1) {
      try { this.idleOsc1.stop(); this.idleOsc1.disconnect(); } catch (e) {}
      this.idleOsc1 = null;
    }
    if (this.idleOsc2) {
      try { this.idleOsc2.stop(); this.idleOsc2.disconnect(); } catch (e) {}
      this.idleOsc2 = null;
    }
    if (this.masterGain) {
      try { this.masterGain.disconnect(); } catch (e) {}
      this.masterGain = null;
    }
    this.isRunning = false;
  }
}

window.velocitySound = new SoundEngine();
