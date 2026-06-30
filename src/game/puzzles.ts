import { PuzzleDefinition } from "./types";

export const PUZZLES: PuzzleDefinition[] = [
  // ==========================================
  // PACK 1: First Signals (5x5, Easy)
  // ==========================================
  {
    id: "p1-1-leaf",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 0,
    title: "Leaf",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0]
    ]
  },
  {
    id: "p1-2-wave",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 1,
    title: "Wave",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 0, 0, 1, 0],
      [0, 0, 1, 1, 0],
      [0, 1, 1, 0, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1]
    ]
  },
  {
    id: "p1-3-moon",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 2,
    title: "Moon",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 1, 1, 1, 0],
      [1, 1, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [1, 1, 0, 0, 0],
      [0, 1, 1, 1, 0]
    ]
  },
  {
    id: "p1-4-cup",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 3,
    title: "Cup",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0],
      [0, 0, 0, 0, 0]
    ]
  },
  {
    id: "p1-5-seed",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 4,
    title: "Seed",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 0, 1, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 1, 1, 0],
      [0, 1, 1, 1, 0],
      [0, 0, 1, 0, 0]
    ]
  },
  {
    id: "p1-6-cloud",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 5,
    title: "Cloud",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 0, 0, 0, 0],
      [0, 1, 1, 0, 0],
      [1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1],
      [0, 0, 0, 0, 0]
    ]
  },
  {
    id: "p1-7-lantern",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 6,
    title: "Lantern",
    size: 5,
    difficulty: "easy",
    solution: [
      [0, 1, 1, 1, 0],
      [1, 1, 1, 1, 1],
      [1, 0, 1, 0, 1],
      [1, 1, 1, 1, 1],
      [0, 1, 1, 1, 0]
    ]
  },
  {
    id: "p1-8-window",
    packId: "pack-1",
    packTitle: "First Signals",
    index: 7,
    title: "Window",
    size: 5,
    difficulty: "easy",
    solution: [
      [1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1],
      [0, 0, 0, 0, 0],
      [1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1]
    ]
  },

  // ==========================================
  // PACK 2: Pattern Sense (8x8, Medium)
  // ==========================================
  {
    id: "p2-1-mountain",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 0,
    title: "Mountain",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 0, 1, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 0, 0, 0],
      [0, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 0, 0, 0, 1],
      [0, 0, 1, 1, 1, 0, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    id: "p2-2-shell",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 1,
    title: "Shell",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 0, 0, 1, 1, 0],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 0, 0, 0, 0, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  {
    id: "p2-3-bloom",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 2,
    title: "Bloom",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 1, 0, 1, 1, 0, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0]
    ]
  },
  {
    id: "p2-4-comet",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 3,
    title: "Comet",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 0, 0, 0, 1, 1, 1],
      [0, 0, 0, 0, 1, 1, 1, 1],
      [0, 0, 0, 1, 1, 1, 1, 1],
      [0, 0, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1, 1, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0],
      [1, 1, 1, 1, 0, 0, 0, 0]
    ]
  },
  {
    id: "p2-5-shield",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 4,
    title: "Shield",
    size: 8,
    difficulty: "medium",
    solution: [
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 1, 1, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0]
    ]
  },
  {
    id: "p2-6-anchor",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 5,
    title: "Anchor",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 1, 1, 0, 0, 0]
    ]
  },
  {
    id: "p2-7-key",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 6,
    title: "Key",
    size: 8,
    difficulty: "medium",
    solution: [
      [0, 0, 1, 1, 1, 0, 0, 0],
      [0, 1, 1, 0, 1, 1, 0, 0],
      [0, 1, 1, 0, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 1, 1],
      [0, 0, 0, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 1, 1]
    ]
  },
  {
    id: "p2-8-crown",
    packId: "pack-2",
    packTitle: "Pattern Sense",
    index: 7,
    title: "Crown",
    size: 8,
    difficulty: "medium",
    solution: [
      [1, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 0, 1, 1, 0, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },

  // ==========================================
  // PACK 3: Quiet Detail (10x10, Hard)
  // ==========================================
  {
    id: "p3-1-temple",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 0,
    title: "Temple",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 0, 0, 0, 0, 0, 0, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    id: "p3-2-tulip",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 1,
    title: "Tulip",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 0, 0, 1, 0, 1, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
    ]
  },
  {
    id: "p3-3-snowflake",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 2,
    title: "Snowflake",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 0, 1, 1, 0, 1, 0, 0],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
      [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
      [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
      [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
      [1, 0, 1, 1, 1, 1, 1, 1, 0, 1],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
      [0, 0, 1, 0, 1, 1, 0, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0]
    ]
  },
  {
    id: "p3-4-sailboat",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 3,
    title: "Sailboat",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 1, 0, 0, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 0, 0, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    id: "p3-5-butterfly",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 4,
    title: "Butterfly",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 0, 1, 1, 1, 1, 0, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 1, 0, 0, 1, 1, 1, 0],
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 0, 0, 0, 0, 0, 0, 1, 1]
    ]
  },
  {
    id: "p3-6-hourglass",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 5,
    title: "Hourglass",
    size: 10,
    difficulty: "hard",
    solution: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 0, 0, 1, 1, 0, 0],
      [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ]
  },
  {
    id: "p3-7-compass",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 6,
    title: "Compass",
    size: 10,
    difficulty: "hard",
    solution: [
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 0, 1, 1, 0, 1, 0, 0],
      [0, 1, 0, 0, 1, 1, 0, 0, 1, 0],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [0, 1, 0, 0, 1, 1, 0, 0, 1, 0],
      [0, 0, 1, 0, 1, 1, 0, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 0, 1, 1, 0, 0, 0, 0]
    ]
  },
  {
    id: "p3-8-helix",
    packId: "pack-3",
    packTitle: "Quiet Detail",
    index: 7,
    title: "Helix",
    size: 10,
    difficulty: "hard",
    solution: [
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
      [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
      [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
      [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
      [1, 1, 1, 0, 0, 0, 0, 1, 1, 1]
    ]
  }
];
