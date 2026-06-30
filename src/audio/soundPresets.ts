import { SoundPreset, SoundPresetName } from "./types";

export const SOUND_PRESETS: Record<SoundPresetName, SoundPreset> = {
  enable: {
    frequencies: [330, 440],
    waveform: "triangle",
    duration: 150,
    gain: 0.1,
    decayStyle: "linear",
  },
  fill: {
    frequencies: [180, 90],
    waveform: "triangle",
    duration: 60,
    gain: 0.12,
    decayStyle: "exponential",
  },
  mark: {
    frequencies: [400, 350],
    waveform: "sine",
    duration: 40,
    gain: 0.06,
    decayStyle: "exponential",
  },
  undo: {
    frequencies: [220, 165],
    waveform: "sine",
    duration: 100,
    gain: 0.08,
    decayStyle: "linear",
  },
  restart: {
    frequencies: [220, 330],
    waveform: "triangle",
    duration: 150,
    gain: 0.08,
    decayStyle: "linear",
  },
  hint: {
    frequencies: [554, 659],
    waveform: "sine",
    duration: 120,
    gain: 0.08,
    decayStyle: "linear",
  },
  completion: {
    frequencies: [440, 554, 659],
    waveform: "triangle",
    duration: 250,
    gain: 0.1,
    decayStyle: "linear",
  },
  next: {
    frequencies: [330, 440],
    waveform: "sine",
    duration: 120,
    gain: 0.07,
    decayStyle: "linear",
  },
};
