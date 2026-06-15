import { useState } from 'react';
import { useGameStore } from '../stores/store';
import TutorJoe from '../components/TutorJoe';
import { motion } from 'framer-motion';

export default function LevelOne() {
  const { foodLevel, increaseFood, levelUp } = useGameStore();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");

  const checkAnswer = () => {
    if (answer.trim() === "System.out.println") {
      setFeedback("Excellent! You earned a loaf of bread! 🍞");
      increaseFood(10);
      setTimeout(levelUp, 2000); // Move to next level after 2 seconds
    } else {
      setFeedback("Not quite. Think about how we 'print' a 'line' in the 'System'...");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      {/* HUD (Heads Up Display) */}
      <div className="absolute top-5 left-5 text-xl font-bold">
        Food: {foodLevel} 🍞 | Level: 1 (Java)
      </div>

      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="bg-gray-800 p-8 rounded-xl shadow-2xl max-w-2xl w-full"
      >
        <h1 className="text-3xl font-bold mb-4 text-green-400">Level 1: The Awakening</h1>
        <p className="mb-6 text-gray-300">
          Your stomach growls. The streets are cold. Suddenly, a man with a warm smile steps out of the shadows.
          "Knowledge is the only way out of here," he says. Let's start with the basics of Java.
        </p>

        <div className="bg-black p-4 rounded-md font-mono text-sm mb-4">
          <p className="text-gray-400">// How do you print "Hello World" in Java?</p>
          <div className="flex items-center gap-2 mt-2">
            <input 
              type="text" 
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="bg-gray-700 text-white px-2 py-1 rounded outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Type command here..."
            />
            <span>("Hello World");</span>
          </div>
        </div>

        <button 
          onClick={checkAnswer}
          className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-bold transition-colors"
        >
          Run Code
        </button>
      </motion.div>

      {/* Conditional rendering of Joe's feedback */}
      <TutorJoe message={feedback || "Type the command to print to the console. I believe in you!"} />
    </div>
  );
}