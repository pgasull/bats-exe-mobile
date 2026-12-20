export class ArcadeAudio {
  private static context: AudioContext | null = null;
  private static master: GainNode | null = null;

  static unlock(): void {
    if (typeof window === 'undefined') return;
    const AudioContextClass = window.AudioContext;
    if (!AudioContextClass) return;
    this.context ??= new AudioContextClass();
    if (!this.master) {
      this.master = this.context.createGain();
      this.master.gain.value = 0.22;
      this.master.connect(this.context.destination);
    }
    if (this.context.state === 'suspended') void this.context.resume();
  }

  static tone(
    frequency: number,
    duration = 0.09,
    type: OscillatorType = 'square',
    volume = 0.16,
    endFrequency = frequency * 0.65
  ): void {
    this.unlock();
    if (!this.context || !this.master) return;
    const oscillator = this.context.createOscillator();
    const gain = this.context.createGain();
    const now = this.context.currentTime;
    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    oscillator.frequency.exponentialRampToValueAtTime(
      Math.max(20, endFrequency), now + duration
    );
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(this.master);
    oscillator.start(now);
    oscillator.stop(now + duration);
  }

  static menu(): void {
    this.tone(520, 0.12, 'square', 0.2, 880);
    this.tone(780, 0.18, 'triangle', 0.12, 1040);
  }

  static shot(): void {
    this.tone(460, 0.055, 'square', 0.09, 180);
  }

  static hit(): void {
    this.tone(190, 0.12, 'sawtooth', 0.18, 55);
  }

  static explosion(): void {
    this.tone(115, 0.38, 'sawtooth', 0.24, 28);
  }

  static musicNote(frequency: number): void {
    this.tone(frequency, 0.34, 'triangle', 0.045, frequency * 0.98);
  }
}
