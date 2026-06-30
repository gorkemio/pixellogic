import { useRef, useCallback } from "react";
import { audioEngine } from "../audio/audioEngine";
import { SoundPresetName } from "../audio/types";

export function useGameAudio() {
  const lastPlayTime = useRef<number>(0);

  const playThrottled = useCallback((preset: SoundPresetName, throttleMs = 120) => {
    const now = Date.now();
    if (now - lastPlayTime.current >= throttleMs) {
      audioEngine.play(preset);
      lastPlayTime.current = now;
    }
  }, []);

  const playSound = useCallback((preset: SoundPresetName) => {
    // Unthrottled plays (for buttons, completion motifs, restarts)
    audioEngine.play(preset);
  }, []);

  const toggleSound = useCallback(() => {
    const nextState = !audioEngine.isEnabled();
    audioEngine.setEnabled(nextState);
    return nextState;
  }, []);

  return {
    isSoundEnabled: audioEngine.isEnabled(),
    toggleSound,
    playFill: () => playThrottled("fill"),
    playMark: () => playThrottled("mark"),
    playUndo: () => playSound("undo"),
    playRestart: () => playSound("restart"),
    playHint: () => playThrottled("hint", 500), // High throttle cooldown for hint triggers
    playCompletion: () => playSound("completion"),
    playNext: () => playSound("next"),
  };
}
export type UseGameAudioReturn = ReturnType<typeof useGameAudio>;
