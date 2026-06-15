// src/screens/TheoryScreens.jsx
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '../stores/store';
import TutorJoe from '../components/TutorJoe';

export default function TheoryScreen({ theoryData }) {
  const { startNextLevel, increaseFood } = useGameStore();
  const [quizState, setQuizState] = useState("idle"); // idle, passed, failed

  const handleQuizAnswer = (index) => {
    if (!theoryData.quiz) return;
    
    if (index === theoryData.quiz.correctIndex) {
      setQuizState("passed");
      increaseFood(theoryData.quiz.reward || 5);
    } else {
      setQuizState("failed");
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 to-gray-950 flex flex-col items-center justify-center p-8 pt-24">
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-gray-900/50 backdrop-blur-xl p-10 rounded-3xl shadow-[0_0_40px_rgba(0,0,0,0.5)] max-w-2xl w-full border border-gray-800"
      >
        {/* Notebook Style Header */}
        <div className="flex items-center gap-4 mb-8 border-b border-gray-800 pb-6">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center border border-blue-500/30">
            📘
          </div>
          <h2 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
            {theoryData.title || "Joe's Notes"}
          </h2>
        </div>

        <p className="text-xl italic mb-8 text-gray-300 leading-relaxed border-l-4 border-indigo-500 pl-4">
          "{theoryData.intro}"
        </p>

        <ul className="space-y-4 text-lg font-medium text-gray-300 mb-10">
          {theoryData.points?.map((point, idx) => (
            <motion.li 
              key={idx}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-start gap-3 bg-black/20 p-4 rounded-xl"
            >
              <span className="text-blue-400 mt-1">✦</span>
              <span dangerouslySetInnerHTML={{ __html: point.replace(/`(.*?)`/g, '<code class="text-amber-300 bg-black/40 px-1 rounded">$1</code>') }} />
            </motion.li>
          ))}
        </ul>

        {/* AI Mini Quiz Injection */}
        {theoryData.quiz && quizState === "idle" && (
          <div className="bg-indigo-950/30 p-6 rounded-2xl border border-indigo-500/20 mb-8">
            <h3 className="text-indigo-300 font-bold mb-4 flex items-center gap-2">
              <span>⚡</span> Quick Check (+{theoryData.quiz.reward} 🍞)
            </h3>
            <p className="mb-4 text-white">{theoryData.quiz.question}</p>
            <div className="grid grid-cols-1 gap-3">
              {theoryData.quiz.options.map((opt, i) => (
                <button 
                  key={i} 
                  onClick={() => handleQuizAnswer(i)}
                  className="bg-gray-800 hover:bg-indigo-600 text-left px-4 py-3 rounded-xl transition-all font-medium text-gray-200"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {quizState === "passed" && (
          <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-emerald-900/30 text-emerald-400 p-4 rounded-xl mb-8 border border-emerald-500/30 font-bold text-center">
            Brilliant! You earned +{theoryData.quiz.reward} Bread. 🍞
          </motion.div>
        )}

        <button
          onClick={startNextLevel}
          disabled={theoryData.quiz && quizState === "idle"}
          className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white hover:from-blue-500 hover:to-indigo-500 px-6 py-4 rounded-xl font-black text-lg transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transform hover:-translate-y-1"
        >
          {theoryData.quiz && quizState === "idle" ? "Complete Quiz to Continue" : "Enter the Sector"}
        </button>
      </motion.div>

      {quizState === "failed" && <TutorJoe message="Not quite! Review the notes and try again." />}
    </div>
  );
}