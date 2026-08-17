import { motion, AnimatePresence } from 'framer-motion';

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function ConfirmDialog({ isOpen, title, message, onConfirm, onCancel }: ConfirmDialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onCancel} className="fixed inset-0 z-40 bg-black/40" />
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="fixed left-1/2 top-1/2 z-50 w-full max-w-sm -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-6">
            <h3 className="text-base font-semibold text-[var(--color-text)]">{title}</h3>
            <p className="mt-2 text-sm text-[var(--color-text-muted)]">{message}</p>
            <div className="mt-6 flex justify-end gap-3">
              <button onClick={onCancel} className="rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm">Cancel</button>
              <button onClick={onConfirm} className="rounded-lg bg-[var(--color-danger)] px-4 py-2 text-sm text-white">Confirm</button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}