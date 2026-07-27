import React, { useState } from 'react';
import { Send } from 'lucide-react';
import Button from '../ui/Button';

const ChatInput = ({ onSend, isLoading = false, placeholder = 'Ask Chef Gemini anything about menu, inventory, or orders...' }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || isLoading) return;
    onSend(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative flex items-center">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className="w-full rounded-2xl bg-slate-900 border border-slate-800 text-slate-100 text-sm py-3.5 pl-4 pr-16 focus:outline-none focus:ring-1 focus:ring-brand-500 focus:border-brand-500 placeholder-slate-500 shadow-inner"
      />
      <div className="absolute right-2">
        <Button
          type="submit"
          size="sm"
          isLoading={isLoading}
          disabled={!text.trim() || isLoading}
          icon={Send}
          className="rounded-xl px-3 py-2"
        >
          Send
        </Button>
      </div>
    </form>
  );
};

export default ChatInput;
