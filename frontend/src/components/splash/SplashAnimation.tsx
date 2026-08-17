import { motion } from 'framer-motion';

export default function SplashAnimation() {
  return (
    <div className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-white overflow-hidden">
      {/* Soft background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-white via-[var(--color-accent)] to-white" />

      {/* Subtle tricolor glow shapes */}
      <motion.div
        className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[var(--color-saffron)] opacity-10 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#138808] opacity-10 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut', delay: 0.5 }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Emblem mark */}
        <motion.div
          className="mb-5 flex h-24 w-24 items-center justify-center rounded-2xl border-2 border-[var(--color-primary-light)] bg-[var(--color-accent)]"
          initial={{ rotate: -8, scale: 0.9 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
        >
          <span className="text-4xl">🏛️</span>
        </motion.div>

        <motion.h1
          className="text-4xl font-bold tracking-tight text-[var(--color-primary-dark)]"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          सरकार सेतु
        </motion.h1>

        <motion.p
          className="mt-2 text-base font-semibold text-[var(--color-text)]"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
        >
          Sarkar Setu
        </motion.p>

        <motion.p
          className="mt-1 text-sm tracking-wide text-[var(--color-text-muted)]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
        >
          Your Gateway to Government Benefits
        </motion.p>

        {/* Progress bar timed to roughly match the 5-second splash window */}
        <motion.div className="mt-9 h-1.5 w-52 overflow-hidden rounded-full bg-[var(--color-accent)]">
          <motion.div
            className="h-full gradient-primary"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 4.3, delay: 0.5, ease: 'easeInOut' }}
          />
        </motion.div>

        <motion.div
          className="tricolor-bar mt-6 w-20 rounded-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 1 }}
        />
      </motion.div>
    </div>
  );
}