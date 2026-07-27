import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const SuggestedPrompt = ({ prompt, onClick }) => {
  return (
    <button
      onClick={() => onClick(prompt.prompt)}
      className="p-3.5 bg-slate-900/80 border border-slate-800 rounded-xl text-left hover:border-brand-500/40 hover:bg-slate-900 transition-all duration-200 group flex items-start justify-between"
    >
      <div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-brand-400 block mb-1">
          {prompt.category}
        </span>
        <h4 className="text-xs font-bold text-slate-200 group-hover:text-slate-100">{prompt.title}</h4>
        <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">{prompt.prompt}</p>
      </div>

      <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-brand-400 transition-colors shrink-0 ml-2 mt-1" />
    </button>
  );
};

export default SuggestedPrompt;
