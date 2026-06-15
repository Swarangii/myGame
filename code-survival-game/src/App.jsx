// src/App.jsx
import React, { useState, useEffect } from 'react';
import { useGameStore } from './stores/store';
import LevelScreen from './screens/levelScreens';
import TheoryScreen from './screens/TheoryScreens';
import levelsData from './data/levels.json';
import { AIContentService } from './services/AIContentService';
import { StorageService } from './services/StorageService';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { level, phase, isGeneratingAI, setGenerating, foodLevel } = useGameStore();
  const [currentLevelData, setCurrentLevelData] = useState(null);

  useEffect(() => {
    const loadLevel = async () => {
      // MODE 1: Developer Created Levels (Priority)
      let data = levelsData[level - 1];

      // MODE 2: AI Generation Fallback
      if (!data) {
        // Check local JSON cache first
        const generatedHistory = StorageService.load('generatedLevels');
        const cachedLevel = generatedHistory.find(l => l.id === `ai_level_${level}`);
        
        if (cachedLevel) {
          data = cachedLevel;
        } else {
          setGenerating(true);
          data = await AIContentService.generateNextContent(level);
          setGenerating(false);
        }
      }
      setCurrentLevelData(data);
    };

    loadLevel();
  }, [level, setGenerating]);

  if (isGeneratingAI) {
    return (
      <div className="min-h-screen bg-gray-950 text-white flex flex-col items-center justify-center">
        <motion.div 
          animate={{ rotate: 360 }} 
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full mb-6"
        />
        <h1 className="text-2xl font-bold text-blue-400 font-mono tracking-widest animate-pulse">
          AI ENGINE COMPILING NEXT SECTOR...
        </h1>
      </div>
    );
  }

  if (!currentLevelData) return null;

  return (
    <div className="relative min-h-screen bg-gray-950 font-sans selection:bg-blue-500/30">
      {/* Global RPG Top Bar */}
      <header className="absolute top-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
        <div className="flex items-center gap-4 bg-gray-900/80 backdrop-blur-md p-3 rounded-2xl border border-gray-800 shadow-xl">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🍞</span>
            <span className="text-xl font-black text-amber-400">{foodLevel}</span>
          </div>
          <div className="w-px h-6 bg-gray-700"></div>
          <div className="text-gray-400 font-bold uppercase tracking-wider text-sm">
            Sector {level}
          </div>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {phase === "theory" && (
          <motion.div key="theory" initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 50 }}>
            <TheoryScreen theoryData={currentLevelData.theory} />
          </motion.div>
        )}
        
        {phase === "challenge" && (
          <motion.div key="challenge" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -50 }}>
            <LevelScreen levelData={currentLevelData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;