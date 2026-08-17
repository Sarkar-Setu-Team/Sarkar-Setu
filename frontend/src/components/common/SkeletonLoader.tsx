import { motion } from 'framer-motion';

export default function SkeletonLoader({ className = 'h-40 w-full' }: { className?: string }) {
  return (
    <motion.div
      className={`rounded-lg bg-[var(--color-accent)] ${className}`}
      animate={{ opacity: [0.5, 1, 0.5] }}
      transition={{ repeat: Infinity, duration: 1.5 }}
    />
  );
}