
// Fix: Use relative path for module import.
import type { Question } from '../types';

const wordsWithDistractors = [
  {
    term: "parasocial",
    definition: "What term describes one-sided relationships with public figures or AI, as chosen by Cambridge Dictionary?",
    distractors: ["stalking", "harassment"]
  },
  {
    term: "vibe coding",
    definition: "What is the term for AI turning natural language into code, as selected by Collins Dictionary?",
    distractors: ["anthropomorphising", "mucking about"]
  },
  {
    term: "rage bait",
    definition: "What do you call online content intentionally designed to provoke anger for engagement, chosen by Oxford University Press?",
    distractors: ["spelling mistakes", "news"]
  }
];

const shuffleArray = <T>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

export const quizQuestions: Question[] = shuffleArray(wordsWithDistractors.map(wordData => {
  const options = shuffleArray([wordData.term, ...wordData.distractors]);
  
  return {
    definition: wordData.definition,
    correctAnswer: wordData.term,
    options: options
  };
}));
