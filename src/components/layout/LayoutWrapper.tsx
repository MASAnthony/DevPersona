import * as React from 'react';
import { ThemeToggle } from '../common/ThemeToggle';

interface Props {
  children: React.ReactNode;
}

export const LayoutWrapper: React.FC<Props> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white flex items-center justify-center p-4 transition-colors duration-300">
      <div className="absolute top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      <div className="w-full max-w-2xl mx-auto relative z-10">
        {children}
      </div>
      <div className="fixed inset-0 bg-gradient-to-br from-blue-50 via-gray-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-black -z-0 opacity-100 pointer-events-none transition-colors duration-300" />
    </div>
  );
};

