
import React from 'react';
import { LANGUAGES } from '../constants';

interface LanguageSelectorProps {
  selectedLanguage: string;
  onChange: (language: string) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ selectedLanguage, onChange }) => {
  return (
    <select
      value={selectedLanguage}
      onChange={(e) => onChange(e.target.value)}
      className="bg-slate-700 text-slate-200 border border-slate-600 rounded-md py-1.5 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
    >
      {LANGUAGES.map((lang) => (
        <option key={lang.value} value={lang.value}>
          {lang.label}
        </option>
      ))}
    </select>
  );
};
