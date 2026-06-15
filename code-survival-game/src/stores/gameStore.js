// src/stores/gameStore.js

import { create } from 'zustand';

export const useGameStore = create((set) => ({
  playerName: "Student",
  foodLevel: 0,
  currentLanguage: "Java",
  level: 1,

  increaseFood: (amount) =>
    set((state) => ({
      foodLevel: state.foodLevel + amount
    })),

  levelUp: () =>
    set((state) => ({
      level: state.level + 1
    })),
}));