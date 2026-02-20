import * as React from 'react';
import { motion } from 'framer-motion';

interface Props {
  question: string;
  children: React.ReactNode;
}

export const QuestionCard: React.FC<Props> = ({ question, children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white/80 dark:bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-200 dark:border-white/10"
    >
      <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 dark:text-transparent dark:bg-clip-text dark:bg-gradient-to-r dark:from-blue-400 dark:to-purple-400">
        {question}
      </h2>
      <div className="grid md:grid-cols-2 gap-4">
        {children}
      </div>
    </motion.div>
  );
};
