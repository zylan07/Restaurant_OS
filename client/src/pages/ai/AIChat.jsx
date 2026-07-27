import React, { useRef, useEffect } from 'react';
import useAIChat from '../../hooks/useAIChat';
import ChatMessage from '../../components/ai/ChatMessage';
import ChatInput from '../../components/ai/ChatInput';
import SuggestedPrompt from '../../components/ai/SuggestedPrompt';
import TypingIndicator from '../../components/ai/TypingIndicator';
import { SUGGESTED_PROMPTS } from '../../utils/aiPrompts';
import { Sparkles, Bot } from 'lucide-react';

const AIChat = () => {
  const { messages, sendMessage, clearChat, isLoading } = useAIChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="space-y-4 max-w-4xl flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-white shadow-glow">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
              Gemini AI Restaurant Assistant
            </h2>
            <p className="text-xs text-slate-400">Powered by Google Gemini 1.5 Flash • Context Aware</p>
          </div>
        </div>
      </div>

      {/* Chat Messages Feed Container */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {/* Suggested Prompts if only welcome message exists */}
        {messages.length <= 1 && (
          <div className="my-6 space-y-3">
            <p className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-400" /> Suggested AI Prompts to Get Started:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SUGGESTED_PROMPTS.map((p, idx) => (
                <SuggestedPrompt key={idx} prompt={p} onClick={sendMessage} />
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <ChatMessage key={msg.id} message={msg} />
        ))}

        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Field Bar */}
      <div className="shrink-0 pt-2">
        <ChatInput onSend={sendMessage} onClear={clearChat} isLoading={isLoading} />
      </div>
    </div>
  );
};

export default AIChat;
