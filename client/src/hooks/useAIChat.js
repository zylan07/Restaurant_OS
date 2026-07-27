import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import aiService from '../services/aiService';
import { showError } from '../utils/toast';

export const useAIChat = () => {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'ai',
      text: 'Hello! I am Chef Gemini, your RestaurantOS AI Operational Assistant. Ask me anything about menu pairings, stock depletion risks, or sales insights!',
      timestamp: new Date(),
    },
  ]);

  const chatMutation = useMutation({
    mutationFn: (promptText) => aiService.chatAssistant(promptText),
    onSuccess: (data) => {
      const replyText = data?.reply || data?.response || 'I have analyzed your prompt against our live database.';
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: 'ai',
          text: replyText,
          timestamp: new Date(),
        },
      ]);
    },
    onError: (error) => {
      showError(error.parsedMessage || 'AI Assistant failed to respond.');
    },
  });

  const sendMessage = (promptText) => {
    if (!promptText.trim()) return;

    const userMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: promptText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    chatMutation.mutate(promptText);
  };

  return {
    messages,
    sendMessage,
    isLoading: chatMutation.isLoading,
  };
};

export default useAIChat;
