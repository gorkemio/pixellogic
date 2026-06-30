export type SoundPresetName =
  | "enable"
  | "fill"
  | "mark"
  | "undo"
  | "restart"
  | "hint"
  | "completion"
  | "next";

export interface SoundPreset {
  frequencies: number[];
  waveform: OscillatorType;
  duration: number; // in milliseconds
  gain: number;
  decayStyle: "exponential" | "linear";
}
