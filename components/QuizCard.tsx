
import React from 'react';
import { motion } from 'framer-motion';
// Fix: Use relative paths for module imports.
import type { Question } from '../types';
import { CheckIcon, XIcon } from './icons';

interface QuizCardProps {
  question: Question;
  questionNumber: number;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
  onNext: () => void;
  selectedAnswer: string | null;
  isAnswered: boolean;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  question,
  questionNumber,
  totalQuestions,
  onAnswer,
  onNext,
  selectedAnswer,
  isAnswered,
}) => {
  const getButtonClass = (option: string) => {
    if (!isAnswered) {
      return 'bg-slate-700 hover:bg-slate-600';
    }
    if (option === question.correctAnswer) {
      return 'bg-green-500/80 border-green-400';
    }
    if (option === selectedAnswer) {
      return 'bg-red-500/80 border-red-400';
    }
    return 'bg-slate-700 opacity-50 border-slate-600';
  };

  return (
    <motion.div
      key={questionNumber}
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className="w-full max-w-2xl"
    >
      <div className="bg-slate-800/50 backdrop-blur-sm p-6 md:p-8 rounded-2xl shadow-2xl border border-slate-700">
        <p className="text-sm font-medium text-blue-400 mb-2">
          Question {questionNumber} / {totalQuestions}
        </p>
        <p className="text-xl md:text-2xl text-slate-200 leading-relaxed mb-8">
          {question.definition}
        </p>
        <div className="grid grid-cols-1 gap-4 mb-8">
          {question.options.map((option) => (
            <button
              key={option}
              onClick={() => onAnswer(option)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-lg text-white font-semibold transition-all duration-300 flex justify-between items-center border ${getButtonClass(option)} ${!isAnswered ? 'cursor-pointer' : 'cursor-not-allowed'}`}
              aria-pressed={selectedAnswer === option}
            >
              <span>{option}</span>
              {isAnswered && option === question.correctAnswer && <CheckIcon className="w-6 h-6 text-white" />}
              {isAnswered && option === selectedAnswer && option !== question.correctAnswer && <XIcon className="w-6 h-6 text-white" />}
            </button>
          ))}
        </div>
        {isAnswered && (
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onClick={onNext}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-lg transition-colors duration-300"
          >
            {questionNumber === totalQuestions ? 'See Results' : 'Next Question'}
          </motion.button>
        )}
      </div>
    </motion.div>
  );
};
