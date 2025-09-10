
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { FeedbackDisplay } from './components/FeedbackDisplay';
import { Loader } from './components/Loader';
import { reviewCode } from './services/geminiService';
import { LANGUAGES } from './constants';

const App: React.FC = () => {
  const [code, setCode] = useState<string>('');
  const [language, setLanguage] = useState<string>(LANGUAGES[0].value);
  const [feedback, setFeedback] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const handleReview = useCallback(async () => {
    if (!code.trim()) {
      setError('Please enter some code to review.');
      return;
    }

    setIsLoading(true);
    setError('');
    setFeedback('');

    try {
      const result = await reviewCode(code, language);
      setFeedback(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [code, language]);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="flex flex-col gap-4">
              <CodeInput
                code={code}
                onCodeChange={setCode}
                language={language}
                onLanguageChange={setLanguage}
              />
              <button
                onClick={handleReview}
                disabled={isLoading}
                className="w-full bg-sky-600 hover:bg-sky-700 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader />
                    Analyzing...
                  </>
                ) : (
                  'Review Code'
                )}
              </button>
            </div>

            <div className="bg-slate-800/50 rounded-lg p-6 min-h-[400px] lg:min-h-[calc(100vh-220px)] flex flex-col">
              <h2 className="text-xl font-semibold text-slate-200 mb-4 border-b border-slate-700 pb-2">
                Review Feedback
              </h2>
              <div className="flex-grow overflow-y-auto">
                {isLoading && !feedback && (
                  <div className="flex flex-col items-center justify-center h-full text-slate-400">
                    <Loader />
                    <p className="mt-2">Gemini is analyzing your code...</p>
                  </div>
                )}
                {error && (
                  <div className="bg-red-900/50 border border-red-700 text-red-300 p-4 rounded-lg">
                    <p className="font-bold">Error</p>
                    <p>{error}</p>
                  </div>
                )}
                {feedback && <FeedbackDisplay content={feedback} />}
                {!isLoading && !error && !feedback && (
                    <div className="flex items-center justify-center h-full text-slate-500">
                        <p>Your code review feedback will appear here.</p>
                    </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
