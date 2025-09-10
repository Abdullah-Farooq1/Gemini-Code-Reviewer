
import React, { useEffect } from 'react';

// This is loaded from CDN in index.html, so we declare it to satisfy TypeScript
declare const markdownit: any;

interface FeedbackDisplayProps {
  content: string;
}

const FeedbackDisplay: React.FC<FeedbackDisplayProps> = ({ content }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && content) {
      try {
        const md = markdownit({
          html: false, // Disable HTML tags in source
          xhtmlOut: false,
          breaks: true,
          linkify: true,
          typographer: true,
          highlight: function (str: string, lang: string) {
            // A simple highlighter, no external library needed.
            // You can replace this with a more sophisticated one like Prism.js or highlight.js if needed.
            return '<pre class="bg-slate-900/70 rounded-md p-4 overflow-x-auto"><code class="language-' +
                   lang + '">' + md.utils.escapeHtml(str) + '</code></pre>';
          }
        });
        const html = md.render(content);
        containerRef.current.innerHTML = html;
      } catch (e) {
        console.error("Error rendering markdown:", e);
        // Fallback to plain text if markdown-it fails
        containerRef.current.innerText = content;
      }
    }
  }, [content]);

  return (
    <div
      ref={containerRef}
      className="prose prose-sm sm:prose-base prose-invert max-w-none 
                 prose-h1:text-2xl prose-h1:font-bold prose-h2:text-xl prose-h2:font-semibold prose-h2:border-b prose-h2:border-slate-700 prose-h2:pb-2
                 prose-p:text-slate-300 prose-li:text-slate-300
                 prose-a:text-sky-400 hover:prose-a:text-sky-300
                 prose-strong:text-slate-100
                 prose-code:bg-slate-700 prose-code:rounded prose-code:px-1.5 prose-code:py-1 prose-code:font-mono prose-code:text-sm prose-code:text-cyan-300
                 prose-pre:bg-slate-900/70 prose-pre:rounded-md prose-pre:p-0 prose-pre:mt-4 prose-pre:mb-4
                 "
    />
  );
};

export { FeedbackDisplay };
