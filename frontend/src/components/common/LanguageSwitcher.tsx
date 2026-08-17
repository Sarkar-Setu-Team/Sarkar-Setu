import { motion } from 'framer-motion';
import { Globe } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../../hooks/useLanguage';
import { SUPPORTED_LANGUAGES } from '../../lib/constants';

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const currentLabel = SUPPORTED_LANGUAGES.find((l) => l.code === language)?.label || 'English';

  return (
    <div className="relative" ref={ref}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs">
        <Globe size={14} /> {currentLabel}
      </button>
      {open && (
        <motion.div initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="absolute right-0 top-full z-20 mt-2 w-32 rounded-lg border border-[var(--color-border)] bg-white p-1 card-shadow-hover">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <button key={lang.code} onClick={() => { setLanguage(lang.code); setOpen(false); }} className="w-full rounded-md px-3 py-2 text-left text-xs hover:bg-[var(--color-accent)]">
              {lang.label}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}