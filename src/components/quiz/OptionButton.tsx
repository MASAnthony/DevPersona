import * as React from 'react';
import { motion } from 'framer-motion';

interface Props {
  text: string;
  onClick: () => void;
}

export const OptionButton: React.FC<Props> = ({ text, onClick }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="w-full py-4 px-6 rounded-xl bg-white dark:bg-gray-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-600/80 border border-gray-200 dark:border-gray-700 hover:border-indigo-300 dark:hover:border-indigo-500 transition-all duration-200 text-left font-medium shadow-sm hover:shadow-md text-gray-700 dark:text-gray-200"
    >
      {text}
    </motion.button>
  );
};
