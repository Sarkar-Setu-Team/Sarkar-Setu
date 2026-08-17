import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useMutation } from '@tanstack/react-query';
import ChatBubble from './ChatBubble';
import ChatInput from './ChatInput';
import SuggestedPrompts from './SuggestedPrompts';
import voiceService from '../../services/voiceService';
import { useLanguage } from '../../hooks/useLanguage';

interface Message {
  role: 'user' | 'ai';
  text: string;
}

// Text-based fallback for the voice assistant — same backend intent/response pipeline,
// just skips the audio recording step (browser mic not required).
export default function ChatWindow() {
  const [messages, setMessages] = useState<Message[]>([]);
  const { language } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  const mutation = useMutation({
    mutationFn: (text: string) => voiceService.sendTextFallback(text, language),
    onSuccess: (data, text) => {
      setMessages((prev) => [...prev, { role: 'user', text }, { role: 'ai', text: data.responseText }]);
    },
  });

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    mutation.mutate(text);
  };

  return (
    <div className="flex h-[480px] flex-col rounded-2xl border border-[var(--color-border)] bg-white card-shadow">
      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-5">
        {messages.length === 0 && <SuggestedPrompts onSelect={handleSend} />}
        {messages.map((msg, i) => <ChatBubble key={i} role={msg.role} text={msg.text} />)}
        {mutation.isPending && (
          <div className="flex gap-1.5 rounded-2xl bg-[var(--color-accent)] px-4 py-3 w-fit">
            {[0, 1, 2].map((i) => (
              <motion.span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-[var(--color-primary-light)]"
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ repeat: Infinity, duration: 1, delay: i * 0.15 }}
              />
            ))}
          </div>
        )}
      </div>
      <ChatInput onSend={handleSend} disabled={mutation.isPending} />
    </div>
  );
}