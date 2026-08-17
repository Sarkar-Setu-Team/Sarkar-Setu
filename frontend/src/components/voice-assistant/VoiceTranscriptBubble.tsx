import { motion } from 'framer-motion';

interface VoiceTranscriptBubbleProps {
  role: 'user' | 'ai';
  text: string;
}

export default function VoiceTranscriptBubble({ role, text }: VoiceTranscriptBubbleProps) {
  const isUser = role === 'user';

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
    >
      <div
        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
          isUser ? 'gradient-primary text-white' : 'bg-[var(--color-accent)] text-[var(--color-text)]'
        }`}
      >
        {!isUser && <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide opacity-70">Sarkar Setu Assistant</p>}
        {text}
      </div>
    </motion.div>
  );
}