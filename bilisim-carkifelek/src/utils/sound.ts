class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;
  private musicEnabled: boolean = true;
  private musicPlaying: boolean = false;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private musicTimerId: number | null = null;
  private stepIndex: number = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();

        this.sfxGain = this.ctx.createGain();
        this.sfxGain.gain.value = this.muted ? 0 : 1;
        this.sfxGain.connect(this.ctx.destination);

        this.musicGain = this.ctx.createGain();
        this.musicGain.gain.value =
          !this.muted && this.musicEnabled ? 0.16 : 0;
        this.musicGain.connect(this.ctx.destination);
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private getSfxDest(): AudioNode | null {
    if (this.muted) return null;
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain) return null;
    return this.sfxGain;
  }

  public setMuted(muted: boolean) {
    this.muted = muted;
    if (this.ctx) {
      const now = this.ctx.currentTime;
      if (this.sfxGain) {
        this.sfxGain.gain.setTargetAtTime(muted ? 0 : 1, now, 0.03);
      }
      if (this.musicGain) {
        this.musicGain.gain.setTargetAtTime(
          !muted && this.musicEnabled ? 0.16 : 0,
          now,
          0.12
        );
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (enabled) {
      this.startAmbientMusic();
    } else {
      this.stopAmbientMusic();
    }
  }

  public isMusicEnabled(): boolean {
    return this.musicEnabled;
  }

  public unlockAndSyncMusic() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (this.musicEnabled && !this.musicPlaying) {
      this.startAmbientMusic();
    }
  }

  // Relaxing Lo-Fi / Ambient Classroom Background Music (Cmaj9 -> Am9 -> Fmaj9 -> G6)
  public startAmbientMusic() {
    if (!this.musicEnabled || this.musicPlaying) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain) return;

    this.musicPlaying = true;
    const now = ctx.currentTime;
    this.musicGain.gain.setTargetAtTime(this.muted ? 0 : 0.16, now, 0.4);

    // Create shared warm lowpass + gentle delay bus for ambient feel
    const masterFilter = ctx.createBiquadFilter();
    masterFilter.type = 'lowpass';
    masterFilter.frequency.value = 1150;
    masterFilter.Q.value = 0.7;

    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.38;

    const delayFeedback = ctx.createGain();
    delayFeedback.gain.value = 0.28;

    const delayFilter = ctx.createBiquadFilter();
    delayFilter.type = 'lowpass';
    delayFilter.frequency.value = 780;

    masterFilter.connect(this.musicGain);
    masterFilter.connect(delay);
    delay.connect(delayFilter);
    delayFilter.connect(delayFeedback);
    delayFeedback.connect(delay);
    delayFilter.connect(this.musicGain);

    // 4-bar relaxing jazz-ambient progression (each bar = 3.2s, beat = 800ms)
    const chords = [
      // Cmaj9: C3, G3, B3, D4, E4
      { pad: [130.81, 196.0, 246.94, 293.66, 329.63], arp: [523.25, 659.25, 587.33, 493.88] },
      // Am9: A2, E3, G3, B3, C4
      { pad: [110.0, 164.81, 196.0, 246.94, 261.63], arp: [440.0, 523.25, 493.88, 392.0] },
      // Fmaj9: F2, C3, E3, G3, A3
      { pad: [87.31, 130.81, 164.81, 196.0, 220.0], arp: [349.23, 440.0, 392.0, 329.63] },
      // G6: G2, D3, E3, B3, D4
      { pad: [98.0, 146.83, 164.81, 246.94, 293.66], arp: [392.0, 493.88, 587.33, 440.0] },
    ];

    const playSoftNote = (
      freq: number,
      startTime: number,
      duration: number,
      peakAmp: number,
      type: OscillatorType = 'sine'
    ) => {
      if (!this.musicPlaying || !this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.linearRampToValueAtTime(peakAmp, startTime + Math.min(0.25, duration * 0.25));
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(masterFilter);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    };

    const scheduleStep = () => {
      if (!this.musicPlaying || !this.ctx) return;
      const t = this.ctx.currentTime + 0.05;
      const barIdx = Math.floor(this.stepIndex / 4) % chords.length;
      const beatInBar = this.stepIndex % 4;
      const chord = chords[barIdx];

      // On beat 0 of every bar, play warm pad chord
      if (beatInBar === 0) {
        chord.pad.forEach((freq, idx) => {
          playSoftNote(freq, t + idx * 0.04, 3.3, idx === 0 ? 0.18 : 0.095, 'triangle');
        });
      }

      // Gentle bell/kalimba melody note on beats
      if (beatInBar === 0 || beatInBar === 2 || (beatInBar === 3 && barIdx % 2 === 1)) {
        const noteFreq = chord.arp[beatInBar % chord.arp.length];
        playSoftNote(noteFreq, t, 1.35, 0.075, 'sine');
      }

      this.stepIndex += 1;
    };

    scheduleStep();
    this.musicTimerId = window.setInterval(scheduleStep, 800);
  }

  public stopAmbientMusic() {
    this.musicPlaying = false;
    if (this.musicTimerId !== null) {
      window.clearInterval(this.musicTimerId);
      this.musicTimerId = null;
    }
    if (this.ctx && this.musicGain) {
      this.musicGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
    }
  }

  // Wheel peg click sound during spin
  public playTick(pitchFactor = 1) {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(680 * pitchFactor, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.032);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  // Bright chime + applause-like shimmer when student is selected
  public playCelebration() {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, idx) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + idx * 0.085;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.22, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.65);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(start);
      osc.stop(start + 0.68);
    });

    const burstCount = 7;
    for (let i = 0; i < burstCount; i++) {
      const delay = 0.15 + i * 0.09 + Math.random() * 0.04;
      const bufferSize = Math.floor(this.ctx.sampleRate * 0.09);
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let j = 0; j < bufferSize; j++) {
        data[j] = (Math.random() * 2 - 1) * Math.exp(-j / (bufferSize * 0.35));
      }

      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1100 + Math.random() * 700, now + delay);
      filter.Q.setValueAtTime(1.4, now + delay);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.14, now + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + 0.09);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(dest);

      noise.start(now + delay);
    }
  }

  // Final 5 seconds tik-tak warning
  public playTimerTick(isOddSecond: boolean) {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(isOddSecond ? 920 : 760, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.06);

    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.09);
  }

  // Resonant Gong when timer hits 0
  public playGong() {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const partials = [
      { freq: 146.83, amp: 0.32, decay: 1.8 },
      { freq: 220.0, amp: 0.22, decay: 1.5 },
      { freq: 293.66, amp: 0.16, decay: 1.2 },
      { freq: 440.0, amp: 0.1, decay: 0.9 },
      { freq: 587.33, amp: 0.06, decay: 0.6 },
    ];

    partials.forEach((p) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(p.freq, now);
      osc.frequency.exponentialRampToValueAtTime(p.freq * 0.985, now + p.decay);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(p.amp, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + p.decay);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    });
  }

  // Soft crisp flip cue
  public playFlip() {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.08);

    gain.gain.setValueAtTime(0.1, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(dest);

    osc.start(now);
    osc.stop(now + 0.1);
  }

  // Correct answer (+10 pts)
  public playSuccess() {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [587.33, 739.99, 880.0];
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + i * 0.07;

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.2, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(start);
      osc.stop(start + 0.38);
    });
  }

  // Pass / could not answer
  public playPass() {
    const dest = this.getSfxDest();
    if (!dest || !this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [349.23, 277.18];
    notes.forEach((freq, i) => {
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = now + i * 0.11;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(0.14, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.22);

      osc.connect(gain);
      gain.connect(dest);

      osc.start(start);
      osc.stop(start + 0.25);
    });
  }
}

export const soundEngine = new SoundEngine();
