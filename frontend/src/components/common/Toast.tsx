import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info } from 'lucide-react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  isVisible: boolean;
  onClose: () => void;
}

const icons = { success: CheckCircle, error: XCircle, info: Info };
const colors = {
  success: 'border-l-[var(--color-success)] text-[var(--color-success)]',
  error: 'border-l-[var(--color-danger)] text-[var(--color-danger)]',
  info: 'border-l-[var(--color-primary)] text-[var(--color-primary)]',
};

export default function Toast({ message, type = 'info', isVisible, onClose }: ToastProps) {
  const Icon = icons[type];

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 30, x: '-50%' }}
          className={`fixed bottom-6 left-1/2 z-[9999] flex items-center gap-3 rounded-lg border-l-4 bg-white px-4 py-3 card-shadow-hover ${colors[type]}`}
          onAnimationComplete={() => setTimeout(onClose, 3000)}
        >
          <Icon size={20} />
          <span className="text-sm font-medium text-[var(--color-text)]">{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}