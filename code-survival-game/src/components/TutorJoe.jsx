import { motion } from 'framer-motion';

export default function TutorJoe({ message }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.5, type: "spring" }}
      className="fixed bottom-10 right-10 bg-blue-600 text-white p-6 rounded-2xl shadow-xl max-w-sm"
    >
      <div className="flex items-center gap-4">
        {/* Placeholder for Joe's Avatar */}
        <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center font-bold text-black">
          JOE
        </div>
        <p className="text-lg font-medium">{message}</p>
      </div>
    </motion.div>
  );
}