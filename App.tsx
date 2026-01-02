
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// Fix: Use relative paths for module imports.
import type { GameStatus } from './types';
import { useQuiz } from './hooks/useQuiz';
import { QuizCard } from './components/QuizCard';
import { ResultsScreen } from './components/ResultsScreen';

const App: React.FC = () => {
  const [gameStatus, setGameStatus] = useState<GameStatus>('not-started');
  const {
    currentQuestion,
    currentQuestionIndex,
    totalQuestions,
    score,
    selectedAnswer,
    isAnswered,
    isCompleted,
    handleAnswerSelect,
    handleNextQuestion,
    resetQuiz,
  } = useQuiz();

  const handleStart = () => {
    resetQuiz();
    setGameStatus('in-progress');
  };

  const handleRestart = () => {
    resetQuiz();
    setGameStatus('in-progress');
  };

  const handleQuizCompletion = () => {
    setGameStatus('completed');
  };

  const onNext = () => {
    if (currentQuestionIndex + 1 < totalQuestions) {
      handleNextQuestion();
    } else {
      handleQuizCompletion();
    }
  };

  return (
    <main className="min-h-screen w-full bg-gradient-to-br from-slate-900 to-gray-900 text-white flex items-center justify-center p-4 font-sans overflow-hidden">
      <div className="absolute inset-0 -z-10 h-full w-full bg-slate-900 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
      <AnimatePresence mode="wait">
        {gameStatus === 'not-started' && (
          <motion.div
            key="start"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-teal-300">
              Words of the Year
            </h1>
            <p className="text-2xl font-bold text-slate-200 mb-8">Quiz 2025</p>
            <p className="max-w-xl mx-auto text-slate-300 mb-10">
              The most important words of 2025
            </p>
            <motion.button
              onClick={handleStart}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-blue-600 text-white font-bold py-3 px-8 rounded-full text-lg transition-colors duration-300 hover:bg-blue-500"
            >
              Start Quiz
            </motion.button>
          </motion.div>
        )}

        {gameStatus === 'in-progress' && !isCompleted && (
          <QuizCard
            key={currentQuestionIndex}
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={totalQuestions}
            onAnswer={handleAnswerSelect}
            onNext={onNext}
            selectedAnswer={selectedAnswer}
            isAnswered={isAnswered}
          />
        )}

        {gameStatus === 'completed' && (
          <ResultsScreen
            key="results"
            score={score}
            totalQuestions={totalQuestions}
            onRestart={handleRestart}
          />
        )}
      </AnimatePresence>
    </main>
  );
};

export default App;
