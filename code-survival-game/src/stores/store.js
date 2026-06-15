// src/stores/store.js
import { create } from 'zustand';
import { StorageService } from '../services/StorageService';

const initialData = StorageService.load('playerData');

export const useGameStore = create((set, get) => ({
  foodLevel: initialData.bread,
  level: initialData.currentLevel,
  phase: "theory", // Can be "theory", "challenge", "map"
  isGeneratingAI: false,
  achievements: initialData.achievements,

  increaseFood: (amount) => set((state) => {
    const newFood = state.foodLevel + amount;
    
    // Save to local JSON simulation
    const pData = StorageService.load('playerData');
    pData.bread = newFood;
    StorageService.save('playerData', pData);

    // Track Analytics
    StorageService.trackAnalytics({ breadEarned: amount });

    return { foodLevel: newFood };
  }),

  setGenerating: (status) => set({ isGeneratingAI: status }),

  goToTheory: () => set({ phase: "theory" }),

  startNextLevel: () => set((state) => {
    const nextLevel = state.level + 1;
    
    // Persist progress
    const pData = StorageService.load('playerData');
    pData.currentLevel = nextLevel;
    pData.completedLevels.push(state.level);
    StorageService.save('playerData', pData);

    return { 
      level: nextLevel, 
      phase: "challenge" 
    };
  }),

  unlockAchievement: (id, title) => {
    const unlocked = StorageService.grantAchievement(id, title);
    if (unlocked) {
      set((state) => ({ achievements: [...state.achievements, { id, title }] }));
      // Could trigger a global toast notification here
    }
  }
}));