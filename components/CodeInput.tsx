
import React from 'react';
import { LanguageSelector } from './LanguageSelector';

interface CodeInputProps {
  code: string;
  onCodeChange: (code: string) => void;
  language: string;
  onLanguageChange: (language: string) => void;
}

export const CodeInput: React.FC<CodeInputProps> = ({ code, onCodeChange, language, onLanguageChange }) => {
  return (
    <div className="flex flex-col h-full bg-slate-800/50 rounded-lg shadow-lg">
      <div className="flex items-center justify-between p-3 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-slate-300">Your Code</h2>
        <LanguageSelector selectedLanguage={language} onChange={onLanguageChange} />
      </div>
      <textarea
        value={code}
        onChange={(e) => onCodeChange(e.target.value)}
        placeholder={`Paste your ${language} code here...`}
        className="w-full flex-grow p-4 bg-transparent text-slate-300 font-mono text-sm resize-none focus:outline-none min-h-[400px] lg:min-h-[calc(100vh-320px)]"
        spellCheck="false"
      />
    </div>
  );
};
