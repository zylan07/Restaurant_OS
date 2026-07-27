import React from 'react';
import { Sparkles } from 'lucide-react';

const TypingIndicator = () => {
  return (
    <div className="flex items-center space-x-3 p-4 bg-slate-900/80 border border-slate-800 rounded-2xl w-fit">
      <div className="w-7 h-7 rounded-lg bg-brand-500/20 border border-brand-500/40 flex items-center justify-center text-brand-400">
        <Sparkles className="w-4 h-4 animate-spin-slow" />
      </div>
      <div className="flex items-center space-x-1.5">
        <span className="text-xs font-semibold text-slate-400">Gemini is thinking</span>
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-1.5 h-1.5 rounded-full bg-brand-500 animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
};

export default TypingIndicator;
