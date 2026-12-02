// Gentle offline Web Audio music-box synthesizer & UI sound effects

class BirthdayAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.isMuted = false;
    this.timerId = null;
    this.stepIndex = 0;

    // Gentle Happy Birthday music-box melody (note frequencies in Hz + duration in ms)
    this.melody = [
      { f: 392.0, d: 340 }, // G4
      { f: 392.0, d: 220 }, // G4
      { f: 440.0, d: 520 }, // A4
      { f: 392.0, d: 520 }, // G4
      { f: 523.25, d: 520 }, // C5
      { f: 493.88, d: 900 }, // B4

      { f: 392.0, d: 340 },
      { f: 392.0, d: 220 },
      { f: 440.0, d: 520 },
      { f: 392.0, d: 520 },
      { f: 587.33, d: 520 }, // D5
      { f: 523.25, d: 900 }, // C5

      { f: 392.0, d: 340 },
      { f: 392.0, d: 220 },
      { f: 783.99, d: 520 }, // G5
      { f: 659.25, d: 520 }, // E5
      { f: 523.25, d: 520 }, // C5
      { f: 493.88, d: 520 }, // B4
      { f: 440.0, d: 860 }, // A4

      { f: 698.46, d: 340 }, // F5
      { f: 698.46, d: 220 }, // F5
      { f: 659.25, d: 520 }, // E5
      { f: 523.25, d: 520 }, // C5
      { f: 587.33, d: 520 }, // D5
      { f: 523.25, d: 1100 }, // C5
    ];
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playTone(freq, durationSec = 0.5, volume = 0.06, type = 'sine') {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const harmGain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    harmonic.type = 'triangle';
    harmonic.frequency.setValueAtTime(freq * 2, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    harmGain.gain.setValueAtTime(0.0001, now);
    harmGain.gain.exponentialRampToValueAtTime(volume * 0.18, now + 0.02);
    harmGain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.6);

    osc.connect(gain);
    harmonic.connect(harmGain);
    gain.connect(this.ctx.destination);
    harmGain.connect(this.ctx.destination);

    osc.start(now);
    harmonic.start(now);
    osc.stop(now + durationSec + 0.05);
    harmonic.stop(now + durationSec + 0.05);
  }

  startMusic() {
    this.ensureContext();
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.scheduleNext();
  }

  scheduleNext() {
    if (!this.isPlaying) return;
    const note = this.melody[this.stepIndex % this.melody.length];
    this.playTone(note.f, note.d / 1000 + 0.25, 0.045, 'sine');
    this.stepIndex += 1;
    this.timerId = setTimeout(() => this.scheduleNext(), note.d);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (!this.isMuted && !this.isPlaying) {
      this.startMusic();
    }
    return this.isMuted;
  }

  playSparkle() {
    if (this.isMuted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.28, 0.04, 'triangle'), i * 65);
    });
  }

  playCelebration() {
    if (this.isMuted) return;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((freq, i) => {
      setTimeout(() => this.playTone(freq, 0.42, 0.055, 'sine'), i * 80);
    });
  }

  playSoftWhoosh() {
    if (this.isMuted) return;
    this.ensureContext();
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const bufferSize = this.ctx.sampleRate * 0.45;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * Math.sin((i / bufferSize) * Math.PI);
    }
    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.45);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(now);
  }
}

export const audioEngine = new BirthdayAudioEngine();
