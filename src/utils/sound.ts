class SoundEngine {
  private ctx: AudioContext | null = null;
  public enabled = true;

  private getCtx(): AudioContext | null {
    if (!this.enabled || typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private tone(freq: number, duration: number, type: OscillatorType = 'sine', gainVal = 0.08, delay = 0) {
    const ctx = this.getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  playClick() {
    this.tone(540, 0.06, 'triangle', 0.05);
  }

  playFlip() {
    this.tone(360, 0.07, 'sine', 0.06);
    this.tone(620, 0.09, 'triangle', 0.06, 0.04);
  }

  playSSR() {
    this.tone(523.25, 0.16, 'triangle', 0.09, 0);
    this.tone(659.25, 0.16, 'triangle', 0.09, 0.09);
    this.tone(783.99, 0.18, 'triangle', 0.09, 0.18);
    this.tone(1046.5, 0.42, 'sine', 0.11, 0.27);
  }

  playSlash() {
    this.tone(240, 0.09, 'sawtooth', 0.06, 0);
    this.tone(130, 0.12, 'square', 0.04, 0.03);
  }

  playHeal() {
    this.tone(587.33, 0.14, 'sine', 0.07, 0);
    this.tone(880, 0.22, 'sine', 0.07, 0.08);
  }

  playUltimate() {
    this.tone(220, 0.22, 'sawtooth', 0.07, 0);
    this.tone(440, 0.25, 'triangle', 0.08, 0.08);
    this.tone(880, 0.35, 'sine', 0.09, 0.16);
  }

  playVictory() {
    this.tone(523.25, 0.14, 'triangle', 0.08, 0);
    this.tone(659.25, 0.14, 'triangle', 0.08, 0.11);
    this.tone(783.99, 0.14, 'triangle', 0.08, 0.22);
    this.tone(1046.5, 0.36, 'triangle', 0.1, 0.33);
  }
}

export const soundFX = new SoundEngine();
