
import React from 'react';
import { RobotIcon } from './Icons';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <RobotIcon className="w-12 h-12 text-sky-400" />
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
          Gemini Code Reviewer
        </h1>
      </div>
      <p className="mt-4 text-lg text-slate-400 max-w-2xl mx-auto">
        Get instant, AI-powered feedback on your code. Improve quality, fix bugs, and learn best practices.
      </p>
    </header>
  );
};
