import { describe, it, expect, beforeEach, vi } from "vitest";
import { audioEngine } from "../audio/audioEngine";

describe("Web Audio Engine Preferences", () => {
  beforeEach(() => {
    localStorage.clear();
    // Reset audioEngine state back to default
    audioEngine.setEnabled(false);
  });

  it("should initialize sound preference as disabled (false) by default", () => {
    expect(audioEngine.isEnabled()).toBe(false);
  });

  it("should persist sound preference to LocalStorage progress schema on toggle", () => {
    audioEngine.setEnabled(true);
    expect(audioEngine.isEnabled()).toBe(true);

    const stored = localStorage.getItem("pixel-logic:progress:v1");
    expect(stored).not.toBeNull();
    if (stored) {
      const parsed = JSON.parse(stored);
      expect(parsed.preferences.soundEnabled).toBe(true);
    }
  });

  it("should restore sound preference correctly on instantiation fallback values", () => {
    localStorage.setItem(
      "pixel-logic:progress:v1",
      JSON.stringify({
        preferences: { theme: "dark", soundEnabled: true },
      })
    );

    // Call internal constructor behavior by setting state manually or mock testing instantiation
    const freshEngine = new (audioEngine.constructor as new () => typeof audioEngine)();
    expect(freshEngine.isEnabled()).toBe(true);
  });
});

describe("AudioContext Invocation and Node Creation", () => {
  let mockOscillator: {
    connect: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
    start: ReturnType<typeof vi.fn>;
    stop: ReturnType<typeof vi.fn>;
    frequency: {
      setValueAtTime: ReturnType<typeof vi.fn>;
      linearRampToValueAtTime: ReturnType<typeof vi.fn>;
    };
  };
  let mockGainNode: {
    connect: ReturnType<typeof vi.fn>;
    disconnect: ReturnType<typeof vi.fn>;
    gain: {
      setValueAtTime: ReturnType<typeof vi.fn>;
      exponentialRampToValueAtTime: ReturnType<typeof vi.fn>;
      linearRampToValueAtTime: ReturnType<typeof vi.fn>;
    };
  };
  let mockAudioContext: {
    currentTime: number;
    state: string;
    resume: ReturnType<typeof vi.fn>;
    createOscillator: ReturnType<typeof vi.fn>;
    createGain: ReturnType<typeof vi.fn>;
    destination: Record<string, unknown>;
  };

  beforeEach(() => {
    localStorage.clear();
    audioEngine.resetContextForTest();

    mockOscillator = {
      connect: vi.fn(),
      disconnect: vi.fn(),
      start: vi.fn(),
      stop: vi.fn(),
      frequency: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
    };

    mockGainNode = {
      connect: vi.fn(),
      disconnect: vi.fn(),
      gain: {
        setValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
      },
    };

    mockAudioContext = {
      currentTime: 0.5,
      state: "suspended",
      resume: vi.fn().mockResolvedValue(undefined),
      createOscillator: vi.fn().mockReturnValue(mockOscillator),
      createGain: vi.fn().mockReturnValue(mockGainNode),
      destination: {},
    };

    vi.stubGlobal("AudioContext", vi.fn().mockImplementation(() => mockAudioContext));
  });

  it("should not initialize AudioContext or connect nodes if sound is disabled", () => {
    audioEngine.setEnabled(false);
    audioEngine.play("fill");

    expect(mockAudioContext.createOscillator).not.toHaveBeenCalled();
    expect(mockAudioContext.createGain).not.toHaveBeenCalled();
  });

  it("should lazy-initialize AudioContext and play sound when sound is enabled", () => {
    audioEngine.setEnabled(true);
    // Reset mock counts to ignore the "enable" sound played during setEnabled(true)
    vi.clearAllMocks();

    audioEngine.play("fill");

    expect(mockAudioContext.createOscillator).toHaveBeenCalled();
    expect(mockAudioContext.createGain).toHaveBeenCalled();
    expect(mockOscillator.start).toHaveBeenCalled();
    expect(mockOscillator.stop).toHaveBeenCalled();
    expect(mockOscillator.connect).toHaveBeenCalledWith(mockGainNode);
    expect(mockGainNode.connect).toHaveBeenCalledWith(mockAudioContext.destination);
  });
});
