import { SOUND_PRESETS } from "./soundPresets";
import { SoundPresetName } from "./types";

class AudioEngine {
  private audioCtx: AudioContext | null = null;
  private soundEnabled = false;

  constructor() {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("pixel-logic:progress:v1");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (parsed && parsed.preferences && typeof parsed.preferences.soundEnabled === "boolean") {
            this.soundEnabled = parsed.preferences.soundEnabled;
          }
        }
      } catch {
        // Fallback silently if storage is blocked
      }
    }
  }

  public isEnabled(): boolean {
    return this.soundEnabled;
  }

  public setEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("pixel-logic:progress:v1");
        let parsed = stored ? JSON.parse(stored) : {};
        if (!parsed || typeof parsed !== "object") parsed = {};
        if (!parsed.preferences || typeof parsed.preferences !== "object") {
          parsed.preferences = {};
        }
        parsed.preferences.soundEnabled = enabled;
        localStorage.setItem("pixel-logic:progress:v1", JSON.stringify(parsed));
      } catch {
        // Fallback silently
      }
    }

    // Play a confirmation note when enabling sound
    if (enabled) {
      // Lazy init and resume context on click before playing
      this.initContext();
      this.play("enable");
    }
  }

  public resetContextForTest() {
    this.audioCtx = null;
  }

  private initContext() {
    if (typeof window === "undefined") return;
    const AudioContextClass = window.AudioContext || (globalThis as typeof globalThis & { AudioContext?: typeof AudioContext }).AudioContext || (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;

    if (!this.audioCtx) {
      try {
        this.audioCtx = new AudioContextClass();
      } catch {
        // Silent fallback on browser block
      }
    }

    if (this.audioCtx && this.audioCtx.state === "suspended") {
      this.audioCtx.resume().catch(() => {
        // Autoplay policy fallback
      });
    }
  }

  public play(presetName: SoundPresetName) {
    if (!this.soundEnabled) return;
    this.initContext();

    if (!this.audioCtx) return;

    const preset = SOUND_PRESETS[presetName];
    if (!preset) return;

    const { frequencies, waveform, duration, gain, decayStyle } = preset;
    const startTime = this.audioCtx.currentTime;
    const durationSeconds = duration / 1000;
    const endTime = startTime + durationSeconds;

    try {
      const osc = this.audioCtx.createOscillator();
      const gainNode = this.audioCtx.createGain();

      osc.type = waveform;

      // Handle pitch sweep / arpeggiator glide
      if (frequencies.length === 1) {
        osc.frequency.setValueAtTime(frequencies[0], startTime);
      } else if (frequencies.length > 1) {
        const stepDuration = durationSeconds / (frequencies.length - 1);
        frequencies.forEach((freq, idx) => {
          if (idx === 0) {
            osc.frequency.setValueAtTime(freq, startTime);
          } else {
            osc.frequency.linearRampToValueAtTime(freq, startTime + idx * stepDuration);
          }
        });
      }

      // Smooth gain envelope (prevent popping)
      gainNode.gain.setValueAtTime(gain, startTime);
      if (decayStyle === "exponential") {
        gainNode.gain.exponentialRampToValueAtTime(0.0001, endTime);
      } else {
        gainNode.gain.linearRampToValueAtTime(0, endTime);
      }

      osc.connect(gainNode);
      gainNode.connect(this.audioCtx.destination);

      osc.start(startTime);
      osc.stop(endTime);

      // Clean up connections to prevent node leak
      setTimeout(() => {
        try {
          osc.disconnect();
          gainNode.disconnect();
        } catch {
          // Silent fallback if context is closed
        }
      }, duration + 100);
    } catch {
      // Autoplay or background audio trigger fallback
    }
  }
}

export const audioEngine = new AudioEngine();
