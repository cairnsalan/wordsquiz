
import React, { useState } from 'react';
import { motion } from 'framer-motion';
// Fix: Use relative path for module import.
import { TrophyIcon, ShareIcon, CheckIcon } from './icons';

interface ResultsScreenProps {
  score: number;
  totalQuestions: number;
  onRestart: () => void;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
  const [isCopied, setIsCopied] = useState(false);
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getFeedback = () => {
    if (percentage === 100) return "Perfect Score! You're a digital culture expert!";
    if (percentage >= 66) return "Great job! You've got a good handle on the latest lingo.";
    if (percentage >= 33) return "Not bad! A few more and you'll be a pro.";
    return "Keep trying! The digital world moves fast.";
  };

  const handleInvite = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500); // Reset after 2.5 seconds
    } catch (err) {
      console.error('Failed to copy: ', err);
      // Optional: Show an error message to the user
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className="w-full max-w-md text-center bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-slate-700"
    >
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 260, damping: 20 }}
      >
        <TrophyIcon className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
      </motion.div>
      <h2 className="text-3xl font-bold text-white mb-2">Quiz Complete!</h2>
      <p className="text-slate-300 mb-6">{getFeedback()}</p>
      <div className="bg-slate-700/50 rounded-lg p-6 mb-8 border border-slate-600">
        <p className="text-lg text-slate-200">Your Score</p>
        <p className="text-5xl font-bold text-white my-2">
          {score} <span className="text-3xl text-slate-400">/ {totalQuestions}</span>
        </p>
        <p className="text-2xl font-semibold text-blue-400">{percentage}%</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.button
          onClick={onRestart}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
        >
          Play Again
        </motion.button>
        <motion.button
          onClick={handleInvite}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className={`w-full font-bold py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 ${isCopied ? 'bg-green-600 text-white' : 'bg-slate-600 hover:bg-slate-500 text-white'}`}
          disabled={isCopied}
        >
          {isCopied ? (
            <>
              <CheckIcon className="w-5 h-5" />
              <span>Link Copied!</span>
            </>
          ) : (
            <>
              <ShareIcon className="w-5 h-5" />
              <span>Invite Friends</span>
            </>
          )}
        </motion.button>
      </div>
    </motion.div>
  );
};
