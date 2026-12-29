/**
 * Subtle browser-synthesized late-night ambient atmosphere (tape hiss + soft detuned chord pad).
 * Uses only Web Audio API — no external copyrighted audio or recordings.
 */
class AmbientAtmosphere {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private isPlaying = false;
  private chordTimer: number | null = null;
  private activeNodes: AudioNode[] = [];
  private chordIndex = 0;

  // Nostalgic minor-9th / major-7th ambient progression
  private readonly chords: number[][] = [
    [130.81, 155.56, 196.0, 233.08, 293.66], // Cm9
    [103.83, 155.56, 196.0, 246.94, 311.13], // Abmaj7
    [116.54, 146.83, 174.61, 220.0, 261.63], // Bbmaj9
    [98.0, 146.83, 174.61, 233.08, 293.66],  // Gm7
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  private playChord(freqs: number[]): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master || !this.isPlaying) return;

    const now = ctx.currentTime;
    const duration = 6.8;

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(520, now);
    filter.frequency.linearRampToValueAtTime(920, now + 2.6);
    filter.frequency.linearRampToValueAtTime(420, now + duration);
    filter.Q.value = 0.9;

    const chordGain = ctx.createGain();
    chordGain.gain.setValueAtTime(0.0001, now);
    chordGain.gain.linearRampToValueAtTime(0.11, now + 1.8);
    chordGain.gain.linearRampToValueAtTime(0.075, now + 4.4);
    chordGain.gain.linearRampToValueAtTime(0.0001, now + duration);

    filter.connect(chordGain);
    chordGain.connect(master);

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(f, now);
      // Gentle tape wow/detune
      osc.detune.setValueAtTime((idx - 2) * 4.5, now);
      osc.detune.linearRampToValueAtTime((idx - 2) * -3.5, now + duration);

      const g = ctx.createGain();
      g.gain.value = idx === 0 ? 0.32 : 0.16;

      osc.connect(g);
      g.connect(filter);
      osc.start(now);
      osc.stop(now + duration + 0.2);
    });
  }

  private startTapeHiss(): void {
    const ctx = this.ctx;
    const master = this.masterGain;
    if (!ctx || !master) return;

    const bufferSize = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.18;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;
    noise.loop = true;

    const bandpass = ctx.createBiquadFilter();
    bandpass.type = 'bandpass';
    bandpass.frequency.value = 1800;
    bandpass.Q.value = 0.6;

    const hissGain = ctx.createGain();
    hissGain.gain.value = 0.028;

    noise.connect(bandpass);
    bandpass.connect(hissGain);
    hissGain.connect(master);
    noise.start();
    this.activeNodes.push(noise, bandpass, hissGain);
  }

  public async toggle(): Promise<boolean> {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return false;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    this.isPlaying = true;
    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
    this.masterGain.gain.linearRampToValueAtTime(0.45, now + 1.2);

    this.startTapeHiss();
    this.playChord(this.chords[this.chordIndex]);
    this.chordIndex = (this.chordIndex + 1) % this.chords.length;

    this.chordTimer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.playChord(this.chords[this.chordIndex]);
      this.chordIndex = (this.chordIndex + 1) % this.chords.length;
    }, 5800);

    return true;
  }

  public stop(): void {
    this.isPlaying = false;
    if (this.chordTimer !== null) {
      window.clearInterval(this.chordTimer);
      this.chordTimer = null;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(Math.max(0.0001, this.masterGain.gain.value), now);
      this.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.6);
    }
    const nodes = this.activeNodes;
    this.activeNodes = [];
    setTimeout(() => {
      nodes.forEach((n) => {
        try {
          if ('stop' in n && typeof (n as AudioBufferSourceNode).stop === 'function') {
            (n as AudioBufferSourceNode).stop();
          }
          n.disconnect();
        } catch {
          // ignore already-stopped nodes
        }
      });
    }, 650);
  }
}

export const ambientAudio = new AmbientAtmosphere();
