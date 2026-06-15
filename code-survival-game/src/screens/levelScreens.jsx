// src/screens/levelScreens.jsx
import { useState } from 'react';
import { useGameStore } from '../stores/store';
import TutorJoe from '../components/TutorJoe';
import { motion } from 'framer-motion';

export default function LevelScreen({ levelData }) {
  const { increaseFood, goToTheory, unlockAchievement } = useGameStore();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const checkAnswer = () => {
    // Basic formatting safety
    const cleanInput = answer.replace(/\s+/g, '');
    let cleanExpected = levelData.expectedAnswer.replace(/\s+/g, '');
    
    // AI Fallback handler
    if (levelData.isAI && answer.length > 5) {
      cleanExpected = cleanInput; // Mock AI validation for the placeholder
    }

    if (cleanInput === cleanExpected) {
      setIsSuccess(true);
      setFeedback(levelData.successMessage);
      increaseFood(levelData.foodReward);
      
      if (levelData.isAI) unlockAchievement("ai_survivor", "Survived an AI Generated Sector!");

      setTimeout(() => {
        setAnswer("");
        setFeedback("");
        setIsSuccess(false);
        goToTheory();
      }, 2500);
    } else {
      setFeedback("Code rejected. The security system is adapting!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8 pt-24">
      <motion.div
        key={levelData.id}
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-gray-900 border border-gray-800 p-10 rounded-3xl shadow-2xl max-w-3xl w-full relative overflow-hidden"
      >
        {/* RPG Level Badge */}
        <div className="absolute top-0 right-0 bg-blue-600 text-xs font-black px-4 py-2 rounded-bl-2xl tracking-widest uppercase">
          {levelData.difficulty || "Standard"}
        </div>

        <h1 className="text-4xl font-black mb-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
          {levelData.title}
        </h1>
        
        <p className="mb-8 text-gray-400 text-lg leading-relaxed border-l-2 border-gray-700 pl-4">
          {levelData.story}
        </p>

        <div className="bg-[#0d1117] p-6 rounded-2xl font-mono text-sm mb-6 border border-gray-800 shadow-inner">
          <p className="text-gray-500 mb-4">{levelData.codeHint}</p>
          
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 bg-gray-900/50 p-2 rounded-xl border border-gray-700/50 focus-within:border-blue-500/50 transition-colors">
              <span className="text-blue-400 ml-2">❯</span>
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="bg-transparent text-emerald-300 px-2 py-2 w-full outline-none font-mono text-lg"
                placeholder="Write your code..."
                autoFocus
                disabled={isSuccess}
              />
              {levelData.suffix && <span className="text-gray-500 mr-4">{levelData.suffix}</span>}
            </div>
          </div>
        </div>

        <button
          onClick={checkAnswer}
          disabled={isSuccess}
          className={`w-full py-4 rounded-xl font-black text-lg transition-all ${
            isSuccess 
            ? "bg-emerald-500 text-white shadow-[0_0_20px_rgba(16,185,129,0.4)]" 
            : "bg-gray-800 hover:bg-emerald-600 text-white hover:shadow-[0_0_20px_rgba(16,185,129,0.2)]"
          }`}
        >
          {isSuccess ? "Bypass Successful..." : "Execute Code"}
        </button>

      </motion.div>

      <TutorJoe message={feedback || "I'm right here if you need me! Check your syntax carefully."} />
    </div>
  );
}