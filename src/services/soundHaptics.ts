import { Vibration } from 'react-native';

declare const require: any;

const soundAssets: Record<string, any> = {
  button: require('../../assets/sounds/button.wav'),
  invalid: require('../../assets/sounds/invalid.wav'),
  victory: require('../../assets/sounds/victory.wav'),
  connect_1: require('../../assets/sounds/connect_1.wav'),
  connect_2: require('../../assets/sounds/connect_2.wav'),
  connect_3: require('../../assets/sounds/connect_3.wav'),
  connect_4: require('../../assets/sounds/connect_4.wav'),
  connect_5: require('../../assets/sounds/connect_5.wav'),
  connect_6: require('../../assets/sounds/connect_6.wav'),
  connect_7: require('../../assets/sounds/connect_7.wav'),
  connect_8: require('../../assets/sounds/connect_8.wav'),
};

class SoundHapticsService {
  private audioCtx: any = null;
  private lastConnectTime = 0;
  private lastInvalidTime = 0;
  private nativePlayers: Record<string, any> = {};

  /**
   * Safe getter for native expo-audio player
   */
  private playWithExpoAudio(soundKey: string): boolean {
    const gProcess = (globalThis as any).process;
    if (gProcess && gProcess.release?.name === 'node' && !gProcess.env?.EXPO_ROUTER_APP_ROOT) {
      return false;
    }

    try {
      const asset = soundAssets[soundKey];
      if (!asset) return false;

      let player = this.nativePlayers[soundKey];
      if (!player) {
        const expoAudio = typeof require !== 'undefined' ? require('expo-audio') : null;
        if (expoAudio && typeof expoAudio.createAudioPlayer === 'function') {
          player = expoAudio.createAudioPlayer(asset);
          this.nativePlayers[soundKey] = player;
        }
      }

      if (player && typeof player.play === 'function') {
        if (typeof player.seekTo === 'function') {
          player.seekTo(0);
        }
        player.play();
        return true;
      }
    } catch {
      // safe fallback
    }
    return false;
  }

  /**
   * Web Audio API synthesizer fallback for Web browsers
   */
  private getWebAudioContext() {
    if (typeof window !== 'undefined') {
      const AudioContextClass =
        (window as any).AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        if (!this.audioCtx) {
          try {
            this.audioCtx = new AudioContextClass();
          } catch {
            return null;
          }
        }
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
        return this.audioCtx;
      }
    }
    return null;
  }

  /**
   * Plays dot connection chime on an ascending musical scale
   * depending on the number of completed pairs (1st to 8th pair).
   */
  playConnect(step: number = 1, soundEnabled: boolean = true) {
    if (!soundEnabled) return;

    const now = Date.now();
    if (now - this.lastConnectTime < 50) return; // Debounce rapid spam
    this.lastConnectTime = now;

    const noteIdx = Math.max(1, Math.min(8, step));
    const soundKey = `connect_${noteIdx}`;

    // 1. Try playing via expo-audio (native mobile devices)
    if (this.playWithExpoAudio(soundKey)) {
      return;
    }

    // 2. Fallback to Web Audio synthesizer on Web
    try {
      const ctx = this.getWebAudioContext();
      if (!ctx) return;

      const scale = [587.33, 659.25, 783.99, 880.0, 987.77, 1174.66, 1318.51, 1567.98];
      const baseFreq = scale[noteIdx - 1];

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(baseFreq * 0.75, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(baseFreq, ctx.currentTime + 0.08);

      gain.gain.setValueAtTime(0.25, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.19);
    } catch {
      // safe fallback
    }
  }

  /**
   * Tactile button press click sound.
   */
  playButton(soundEnabled: boolean = true) {
    if (!soundEnabled) return;

    // 1. Try native expo-audio
    if (this.playWithExpoAudio('button')) {
      return;
    }

    // 2. Web fallback
    try {
      const ctx = this.getWebAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(450, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(220, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.05);
    } catch {
      // safe
    }
  }

  /**
   * Triumphant harmonic victory fanfare chord sequence.
   */
  playVictory(soundEnabled: boolean = true) {
    if (!soundEnabled) return;

    // 1. Try native expo-audio
    if (this.playWithExpoAudio('victory')) {
      return;
    }

    // 2. Web fallback
    try {
      const ctx = this.getWebAudioContext();
      if (!ctx) return;

      const chordNotes = [
        { freqs: [523.25, 659.25], time: 0.0 },
        { freqs: [659.25, 783.99], time: 0.12 },
        { freqs: [783.99, 1046.5], time: 0.24 },
        { freqs: [1046.5, 1318.5], time: 0.38 },
      ];

      chordNotes.forEach(({ freqs, time }) => {
        freqs.forEach((f) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(f, ctx.currentTime + time);

          const dur = time >= 0.38 ? 0.45 : 0.2;
          gain.gain.setValueAtTime(0.18, ctx.currentTime + time);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + time + dur);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(ctx.currentTime + time);
          osc.stop(ctx.currentTime + time + dur + 0.02);
        });
      });
    } catch {
      // safe
    }
  }

  /**
   * Invalid movement error sound with anti-spam throttle.
   */
  playInvalid(soundEnabled: boolean = true) {
    if (!soundEnabled) return;

    const now = Date.now();
    if (now - this.lastInvalidTime < 160) return; // Prevent buzzing when dragging along obstacles
    this.lastInvalidTime = now;

    // 1. Try native expo-audio
    if (this.playWithExpoAudio('invalid')) {
      return;
    }

    // 2. Web fallback
    try {
      const ctx = this.getWebAudioContext();
      if (!ctx) return;

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(130, ctx.currentTime);

      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    } catch {
      // safe
    }
  }

  // Haptics
  vibrateConnect(vibrationEnabled: boolean = true) {
    if (!vibrationEnabled) return;
    try {
      if (Vibration && typeof Vibration.vibrate === 'function') {
        Vibration.vibrate(25);
      }
    } catch {
      // safe
    }
  }

  vibrateVictory(vibrationEnabled: boolean = true) {
    if (!vibrationEnabled) return;
    try {
      if (Vibration && typeof Vibration.vibrate === 'function') {
        Vibration.vibrate([0, 80, 50, 120, 50, 180]);
      }
    } catch {
      // safe
    }
  }

  vibrateInvalid(vibrationEnabled: boolean = true) {
    if (!vibrationEnabled) return;

    const now = Date.now();
    if (now - this.lastInvalidTime < 160) return;
    this.lastInvalidTime = now;

    try {
      if (Vibration && typeof Vibration.vibrate === 'function') {
        Vibration.vibrate(40);
      }
    } catch {
      // safe
    }
  }

  dispose() {
    // Release native expo-audio players
    Object.values(this.nativePlayers).forEach((player) => {
      try {
        if (player && typeof player.release === 'function') {
          player.release();
        } else if (player && typeof player.pause === 'function') {
          player.pause();
        }
      } catch {}
    });
    this.nativePlayers = {};

    if (this.audioCtx) {
      try {
        this.audioCtx.close().catch(() => {});
      } catch {}
      this.audioCtx = null;
    }
  }
}

export const soundHaptics = new SoundHapticsService();
