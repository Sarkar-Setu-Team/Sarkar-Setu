import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSend: (text: string) => void;
  disabled: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSend(value);
    setValue('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[var(--color-border)] px-4 py-3">
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Type your question... (e.g. Mujhe scholarship chahiye)"
        disabled={disabled}
        className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <motion.button
        type="submit"
        disabled={disabled || !value.trim()}
        whileTap={{ scale: 0.9 }}
        className="flex h-10 w-10 items-center justify-center rounded-lg gradient-primary text-white disabled:opacity-50"
      >
        <Send size={16} />
      </motion.button>
    </form>
  );
}