// ============================================================
// Auspicious Background Music & Audio Synthesizer Manager
// Dedicated singleton with soft tone, low volume, continuous loop,
// and reliable pub/sub toggle state.
// ============================================================

class AudioManager {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.isPlaying = false;
    this.timer = null;
    this.listeners = new Set();
    this.volume = 0.80; // Soft, low background volume
  }

  init() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);
    return this.ctx;
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.isPlaying);
    return () => this.listeners.delete(listener);
  }

  notify() {
    this.listeners.forEach((fn) => fn(this.isPlaying));
  }

  // Soft bansuri flute note with breath attack and gentle vibrato
  playFluteNote(freq, when, dur, vol = 0.038) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const noteGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = "sine";
    osc1.frequency.setValueAtTime(freq, when);

    osc2.type = "triangle";
    osc2.frequency.setValueAtTime(freq * 2, when);

    // Warm low-pass acoustic filtering
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1800, when);

    // Soft 5Hz flute vibrato
    lfo.frequency.setValueAtTime(5.2, when);
    lfoGain.gain.setValueAtTime(0, when);
    lfoGain.gain.linearRampToValueAtTime(freq * 0.005, when + Math.min(0.4, dur / 2));
    lfo.connect(lfoGain);
    lfoGain.connect(osc1.frequency);

    // Breath-in envelope
    noteGain.gain.setValueAtTime(0.0001, when);
    noteGain.gain.exponentialRampToValueAtTime(vol, when + Math.min(0.12, dur / 3));
    noteGain.gain.setValueAtTime(vol, when + dur * 0.7);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.setValueAtTime(0.08, when); // Subtle octave breath

    osc1.connect(noteGain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(noteGain);
    noteGain.connect(filter);
    filter.connect(this.masterGain);

    osc1.start(when);
    osc2.start(when);
    lfo.start(when);

    osc1.stop(when + dur + 0.05);
    osc2.stop(when + dur + 0.05);
    lfo.stop(when + dur + 0.05);
  }

  // Auspicious Tanpura drone in D / Pa
  playTanpura(when, dur, vol = 0.015) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    // Root D3 (146.83 Hz) and Fifth A3 (220 Hz)
    [146.83, 220, 293.66].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, when);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(500, when);

      gain.gain.setValueAtTime(0.0001, when);
      gain.gain.exponentialRampToValueAtTime(vol * (idx === 0 ? 1 : 0.6), when + 0.8);
      gain.gain.setValueAtTime(vol * (idx === 0 ? 1 : 0.6), when + dur - 0.8);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(when);
      osc.stop(when + dur + 0.1);
    });
  }

  // Distant temple chime bell
  playBell(when, vol = 0.018) {
    if (!this.ctx || !this.masterGain) return;
    const ctx = this.ctx;

    [1046.5, 1318.5, 1567.98].forEach((f, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, when);

      gain.gain.setValueAtTime(0.0001, when + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(vol * 0.7, when + i * 0.06 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, when + i * 0.06 + 2.5);

      osc.connect(gain);
      gain.connect(this.masterGain);

      osc.start(when + i * 0.06);
      osc.stop(when + i * 0.06 + 2.6);
    });
  }

  // Sacred Raag Yaman Auspicious Wedding Phrase (~9.6s loop)
  playPhrase(t) {
    if (!this.isPlaying) return;

    // 1. Tanpura drone across the whole phrase
    this.playTanpura(t, 9.6, 0.012);

    // 2. Soft temple bell at beginning
    this.playBell(t + 0.1, 0.015);

    // 3. Auspicious Bansuri melody notes: [frequency, offsetTime, duration]
    const melody = [
      [293.66, 0.5, 0.8],  // Re
      [369.99, 1.4, 1.1],  // Ga
      [440.00, 2.7, 1.3],  // Pa
      [493.88, 4.2, 0.9],  // Dha
      [554.37, 5.2, 0.8],  // Ni
      [587.33, 6.1, 1.4],  // Sa' (high)
      [493.88, 7.7, 0.7],  // Dha
      [440.00, 8.5, 0.9]   // Pa
    ];

    melody.forEach(([freq, offset, dur]) => {
      this.playFluteNote(freq, t + offset, dur, 0.026);
    });
  }

  start() {
    this.init();
    if (!this.ctx) return;

    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }

    if (this.isPlaying) return;
    this.isPlaying = true;
    this.notify();

    // Gentle fade in
    this.masterGain.gain.setValueAtTime(0.001, this.ctx.currentTime);
    this.masterGain.gain.linearRampToValueAtTime(this.volume, this.ctx.currentTime + 1.2);

    // Immediate phrase
    this.playPhrase(this.ctx.currentTime + 0.1);

    // Endless seamless loop every 9600ms
    const loopInterval = 9600;
    this.timer = setInterval(() => {
      if (this.isPlaying && this.ctx) {
        this.playPhrase(this.ctx.currentTime + 0.1);
      }
    }, loopInterval);
  }

  stop() {
    if (!this.isPlaying) return;
    this.isPlaying = false;
    this.notify();

    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }

    // Gentle fade out
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.4);
    }
  }

  toggle() {
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
  }
}

export const audioManager = new AudioManager();
