/**
 * src/audio/sensory_synth.js
 * Mute-by-default WebAudio synthesizer for Sun-Abacus Sea.
 * Enforces a strict <= 760 Hz low-pass filter and DynamicsCompressorNode
 * brick-wall limiter for sensory-safe maritime ambience.
 */

export const MAX_FREQ_HZ = 760;

export class SensoryMaritimeSynth {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.lowPass = null;
    this.limiter = null;
    this.hardLimiter = null;
    this.muted = true; // Strictly mute-by-default
  }

  init() {
    if (this.ctx) return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();

    // Brick-wall limiter (-20 dB threshold, 20:1 ratio)
    this.limiter = this.ctx.createDynamicsCompressor();
    this.limiter.threshold.setValueAtTime(-20, this.ctx.currentTime);
    this.limiter.knee.setValueAtTime(0, this.ctx.currentTime);
    this.limiter.ratio.setValueAtTime(20, this.ctx.currentTime);
    this.limiter.attack.setValueAtTime(0.002, this.ctx.currentTime);
    this.limiter.release.setValueAtTime(0.15, this.ctx.currentTime);

    this.hardLimiter = this.ctx.createWaveShaper();
    const ceiling = 0.9;
    const curve = new Float32Array(4096);
    for (let i = 0; i < curve.length; i++) {
      const input = (i / (curve.length - 1)) * 2 - 1;
      curve[i] = Math.max(-ceiling, Math.min(ceiling, input));
    }
    this.hardLimiter.curve = curve;
    this.hardLimiter.oversample = "4x";

    // Sensory <= 760 Hz low-pass envelope
    this.lowPass = this.ctx.createBiquadFilter();
    this.lowPass.type = "lowpass";
    this.lowPass.frequency.setValueAtTime(MAX_FREQ_HZ, this.ctx.currentTime);
    this.lowPass.Q.setValueAtTime(0.7, this.ctx.currentTime);

    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.muted ? 0 : 0.22, this.ctx.currentTime);

    this.lowPass.connect(this.limiter);
    this.limiter.connect(this.hardLimiter);
    this.hardLimiter.connect(this.masterGain);
    this.masterGain.connect(this.ctx.destination);
  }

  toggleMute() {
    this.init();
    if (!this.ctx) return this.muted;
    if (this.ctx.state === "suspended") {
      this.ctx.resume();
    }
    this.muted = !this.muted;
    this.masterGain.gain.setTargetAtTime(
      this.muted ? 0 : 0.22,
      this.ctx.currentTime,
      0.02
    );
    return this.muted;
  }

  /**
   * Karplus-Strong plucked string note (clamped strictly <= 760 Hz).
   */
  pluckString(freqHz = 220, damping = 0.982) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const safeFreq = Math.min(MAX_FREQ_HZ, Math.max(55, freqHz));
    const sampleRate = this.ctx.sampleRate;
    const period = Math.max(2, Math.round(sampleRate / safeFreq));
    const durationSec = 1.4;
    const totalSamples = Math.floor(sampleRate * durationSec);

    const buffer = this.ctx.createBuffer(1, totalSamples, sampleRate);
    const data = buffer.getChannelData(0);

    // Seed delay line with low-amplitude noise burst
    const ring = new Float32Array(period);
    for (let i = 0; i < period; i++) {
      ring[i] = (Math.random() * 2 - 1) * 0.35;
    }

    let idx = 0;
    for (let i = 0; i < totalSamples; i++) {
      const nextIdx = (idx + 1) % period;
      const avg = 0.5 * (ring[idx] + ring[nextIdx]) * damping;
      data[i] = ring[idx];
      ring[idx] = avg;
      idx = nextIdx;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.connect(this.lowPass);
    src.start();
  }

  /**
   * Low-pitched wooden abacus bead click (<= 440 Hz) for stamp & tension feedback.
   */
  playAbacusClick(tensionNorm = 0) {
    if (this.muted) return;
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();

    const baseFreq = Math.min(480, 180 + tensionNorm * 240);
    osc.type = "triangle";
    osc.frequency.setValueAtTime(baseFreq, now);
    osc.frequency.exponentialRampToValueAtTime(90, now + 0.045);

    env.gain.setValueAtTime(0.28, now);
    env.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(env);
    env.connect(this.lowPass);
    osc.start(now);
    osc.stop(now + 0.055);
  }
}
