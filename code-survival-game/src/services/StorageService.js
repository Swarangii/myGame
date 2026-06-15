// src/services/StorageService.js
export const StorageService = {
  // Default Schemas
  defaults: {
    playerData: { bread: 0, completedLevels: [], completedLessons: [], achievements: [], currentLevel: 1, xp: 0 },
    generatedLevels: [],
    generatedLessons: [],
    usedConcepts: {},
    analytics: { levelsCompleted: 0, breadEarned: 0, accuracy: 100, timeSpent: 0 }
  },

  load: (fileName) => {
    const data = localStorage.getItem(`${fileName}.json`);
    return data ? JSON.parse(data) : StorageService.defaults[fileName];
  },

  save: (fileName, data) => {
    localStorage.setItem(`${fileName}.json`, JSON.stringify(data));
  },

  trackAnalytics: (metrics) => {
    const stats = StorageService.load('analytics');
    const updatedStats = { ...stats, ...metrics };
    StorageService.save('analytics', updatedStats);
  },

  grantAchievement: (id, title) => {
    const data = StorageService.load('playerData');
    if (!data.achievements.find(a => a.id === id)) {
      data.achievements.push({ id, title, unlockedAt: new Date().toISOString() });
      StorageService.save('playerData', data);
      return true; // Newly unlocked
    }
    return false;
  }
};