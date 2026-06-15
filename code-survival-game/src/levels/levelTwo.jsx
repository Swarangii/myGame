// LevelTwo.jsx
import { useState } from 'react';
import { useGameStore } from '../stores/store';
import TutorJoe from '../components/TutorJoe';
import { motion } from 'framer-motion';
export default function LevelTwo() {
  const { foodLevel, increaseFood, goToTheory } = useGameStore();
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const checkAnswer = () => {
    // Remove spaces to make validation slightly easier
    const cleanAnswer = answer.replace(/\s+/g, '');
    if (cleanAnswer === "intrations=5;") {
      setFeedback("Perfect! You've secured the rations. Let's keep moving. 🍞");
      increaseFood(5);
      setTimeout(goToTheory, 2500); // Move to next theory screen
    } else if (!answer.includes(";")) {
      setFeedback("Don't forget the semicolon ';' at the end of your statement!");
    } else if (!answer.includes("int")) {
      setFeedback("What data type do we use for whole numbers?");
    } else {
      setFeedback("Check your spelling. We need an integer named 'rations' set to 5.");
    }
  };
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      <div className="absolute top-5 left-5 text-xl font-bold">
        Food: {foodLevel} 🍞 | Level: 2 (Java)
      </div>
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }} 
        animate={{ scale: 1, opacity: 1 }} 
        className="bg-gray-800 p-8 rounded-xl shadow-2xl max-w-2xl w-full"
      >
        <h1 className="text-3xl font-bold mb-4 text-green-400">Level 2: Securing the Bag</h1>
        <p className="mb-6 text-gray-300">
          The alleyway is getting colder. "You earned that bread earlier," Joe says, glancing around nervously. 
          "But we can't just carry it in our hands. We need a container to store it securely."
        </p>
        <div className="bg-black p-4 rounded-md font-mono text-sm mb-4">
          <p className="text-gray-400">// Declare an integer variable named 'rations' and assign it the value of 5.</p>
          <div className="flex items-center mt-2">
            <input 
              type="text" 
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              className="bg-gray-700 text-white px-3 py-2 w-full rounded outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. int age = 20;"
            />
          </div>
        </div>
        <button 
          onClick={checkAnswer}
          className="bg-green-500 hover:bg-green-600 px-6 py-2 rounded-lg font-bold transition-colors"
        >
          Run Code
        </button>
      </motion.div>

      <TutorJoe message={feedback || "Check your notebook if you forgot how to declare a variable!"} />
    </div>
  );
}