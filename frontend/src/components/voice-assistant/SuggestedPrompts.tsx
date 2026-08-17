import { motion } from 'framer-motion';

const SUGGESTIONS = [
  'Mujhe education ke liye scheme chahiye',
  'Main housing scheme ke liye eligible hoon?',
  'Kaunse documents chahiye scholarship ke liye?',
];

interface SuggestedPromptsProps {
  onSelect: (text: string) => void;
}

export default function SuggestedPrompts({ onSelect }: SuggestedPromptsProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-center">
      <p className="text-sm text-[var(--color-text-muted)]">Try asking:</p>
      <div className="flex flex-col gap-2">
        {SUGGESTIONS.map((q, i) => (
          <motion.button
            key={q}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => onSelect(q)}
            className="rounded-full border border-[var(--color-border)] px-4 py-2 text-xs text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {q}
          </motion.button>
        ))}
      </div>
    </div>
  );
}