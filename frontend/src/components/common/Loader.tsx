import { motion } from 'framer-motion';

export default function Loader({ size = 32, fullScreen = false }: { size?: number; fullScreen?: boolean }) {
  const spinner = (
    <motion.div
      style={{ width: size, height: size }}
      className="rounded-full border-4 border-[var(--color-accent)] border-t-[var(--color-primary)]"
      animate={{ rotate: 360 }}
      transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
  );

  if (fullScreen) {
    return <div className="flex h-screen w-full items-center justify-center bg-white">{spinner}</div>;
  }
  return <div className="flex items-center justify-center p-4">{spinner}</div>;
}