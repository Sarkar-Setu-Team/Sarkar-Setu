import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="flex min-h-screen">
      <div className="hidden w-1/2 flex-col items-center justify-center gradient-primary p-12 md:flex">
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15">
            <span className="text-2xl">🏛️</span>
          </div>
          <h2 className="text-2xl font-bold text-white">सरकार सेतु</h2>
          <p className="mt-3 max-w-sm text-sm text-white/85">
            Your Gateway to Government Benefits — Find, Check, Apply.
          </p>
        </motion.div>
      </div>

      <div className="flex w-full items-center justify-center bg-white px-6 py-12 md:w-1/2">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }} className="w-full max-w-sm">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 md:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
              <span className="text-xs">🏛️</span>
            </div>
            <span className="font-bold text-[var(--color-primary-dark)]">Sarkar Setu</span>
          </Link>

          <h1 className="text-2xl font-bold text-[var(--color-text)]">{title}</h1>
          {subtitle && <p className="mt-2 text-sm text-[var(--color-text-muted)]">{subtitle}</p>}

          <div className="mt-8">{children}</div>
        </motion.div>
      </div>
    </div>
  );
}