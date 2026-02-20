import * as React from 'react';
import { motion } from 'framer-motion';
import type { PersonalityType } from '../../data/personalityData';
import { Share2, RefreshCw } from 'lucide-react';

interface Props {
  data: PersonalityType;
  onRestart: () => void;
}

export const ResultCard: React.FC<Props> = ({ data, onRestart }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`relative p-8 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white dark:bg-gray-900 ${data.color.replace('bg-', 'border-').replace('500', '500/30')} border-2`}
    >
      {/* Background Glow */}
      <div className={`absolute -inset-0.5 blur-2xl opacity-20 ${data.color}`} />
      
      <div className="relative z-10 text-center">
        <div className={`inline-block p-4 rounded-full mb-6 ${data.color} bg-opacity-20`}>
          <span className="text-4xl">🚀</span>
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          {data.title}
        </h1>
        
        <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto leading-relaxed">
          {data.description}
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {data.strengths.map((strength, index) => (
            <div key={index} className="bg-gray-50 dark:bg-white/5 p-3 rounded-lg border border-gray-200 dark:border-white/5">
              <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{strength}</span>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button
            onClick={onRestart}
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold hover:bg-gray-800 dark:hover:bg-gray-200 transition-colors"
          >
            <RefreshCw size={20} />
            Retake Quiz
          </button>
          
          <button
            className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-bold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors border border-gray-200 dark:border-gray-700"
          >
            <Share2 size={20} />
            Share Result
          </button>
        </div>
      </div>
    </motion.div>
  );
};
