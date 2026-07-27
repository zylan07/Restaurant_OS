import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';

const MarkdownRenderer = ({ content = '' }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Process basic Markdown formatting safely
  const formatMarkdown = (text) => {
    if (!text) return '';

    // Split paragraphs
    const paragraphs = text.split('\n\n');

    return paragraphs.map((para, pIdx) => {
      let formattedPara = para;

      // Handle bold **text**
      const parts = formattedPara.split(/(\*\*.*?\*\*)/g);

      return (
        <p key={pIdx} className="mb-2 last:mb-0 leading-relaxed text-slate-200 text-xs sm:text-sm">
          {parts.map((part, idx) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={idx} className="font-bold text-slate-100">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            if (part.startsWith('* ') || part.startsWith('- ')) {
              return (
                <span key={idx} className="block pl-4 relative my-1 text-slate-300">
                  <span className="absolute left-1 text-brand-400">•</span>
                  {part.slice(2)}
                </span>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <div className="relative group">
      <div className="prose prose-invert max-w-none text-xs sm:text-sm space-y-2">
        {formatMarkdown(content)}
      </div>

      <button
        onClick={handleCopy}
        className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2 right-0 p-1.5 rounded-lg bg-slate-800 border border-slate-700 text-slate-400 hover:text-slate-200"
        title="Copy response"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
};

export default MarkdownRenderer;
