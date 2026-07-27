import React from 'react';
import { Sparkles, User } from 'lucide-react';
import MarkdownRenderer from './MarkdownRenderer';
import { formatTime } from '../../utils/dateFormatter';

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
      {/* Avatar */}
      <div
        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 shadow-md ${
          isUser
            ? 'bg-brand-500/20 text-brand-400 border border-brand-500/30'
            : 'bg-gradient-to-tr from-brand-600 to-purple-600 text-white shadow-glow'
        }`}
      >
        {isUser ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
      </div>

      {/* Bubble */}
      <div className={`max-w-xl space-y-1 ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`p-4 rounded-2xl border text-xs sm:text-sm shadow-md ${
            isUser
              ? 'bg-brand-600/15 border-brand-500/30 text-slate-100 rounded-tr-none'
              : 'bg-slate-900/90 border-slate-800 text-slate-200 rounded-tl-none'
          }`}
        >
          <MarkdownRenderer content={message.content} />
        </div>

        <span className="text-[10px] text-slate-500 block px-1">
          {formatTime(message.timestamp || new Date())}
        </span>
      </div>
    </div>
  );
};

export default ChatMessage;
