import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function NotFoundPage() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-white px-4 text-center">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[var(--color-primary-light)] bg-[var(--color-accent)]">
          <span className="text-2xl">🏛️</span>
        </div>
        <h1 className="text-6xl font-bold text-[var(--color-primary)]">404</h1>
        <p className="mt-3 text-lg text-[var(--color-text-muted)]">
          This page doesn't exist — it may have moved or been removed.
        </p>
        <Link
          to="/dashboard"
          className="mt-6 inline-block rounded-lg gradient-primary px-6 py-2.5 text-sm font-medium text-white"
        >
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}