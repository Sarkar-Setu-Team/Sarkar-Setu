import { motion } from 'framer-motion';

interface ChatBubbleProps {
  role: 'user' | 'ai';
  text: string;
}

export default function ChatBubble({ role, text }: ChatBubbleProps) {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser ? 'gradient-primary text-white' : 'bg-[var(--color-accent)] text-[var(--color-text)]'
        }`}
      >
        {text}
      </div>
    </motion.div>
  );
}