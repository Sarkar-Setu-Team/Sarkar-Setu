import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Check } from 'lucide-react';
import { useLanguage } from '../../hooks/useLanguage';
import { SUPPORTED_LANGUAGES } from '../../lib/constants';

// Shown once, right after signup — before profile setup, so the rest of onboarding
// renders in the citizen's chosen language.
export default function LanguageSelectPage() {
  const { language, setLanguage } = useLanguage();
  const navigate = useNavigate();

  const handleContinue = () => {
    navigate('/onboarding/profile');
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] px-6">
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-white p-8 text-center card-shadow-hover">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[var(--color-primary-light)] bg-[var(--color-accent)]">
          <span className="text-2xl">🌐</span>
        </div>

        <h1 className="text-xl font-bold text-[var(--color-text)]">भाषा चुनें / Select Language</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">You can change this anytime from the navbar</p>

        <div className="mt-6 flex justify-center gap-3">
          {SUPPORTED_LANGUAGES.map((lang) => (
            <motion.button
              key={lang.code}
              whileTap={{ scale: 0.96 }}
              onClick={() => setLanguage(lang.code)}
              className={`flex items-center gap-2 rounded-xl border-2 px-6 py-3 text-sm font-medium ${
                language === lang.code
                  ? 'border-[var(--color-primary)] bg-[var(--color-accent)] text-[var(--color-primary-dark)]'
                  : 'border-[var(--color-border)] text-[var(--color-text)]'
              }`}
            >
              {language === lang.code && <Check size={16} />}
              {lang.label}
            </motion.button>
          ))}
        </div>

        <motion.button
          whileTap={{ scale: 0.98 }}
          onClick={handleContinue}
          className="mt-8 w-full rounded-lg gradient-primary py-3 text-sm font-medium text-white"
        >
          Continue
        </motion.button>
      </motion.div>
    </div>
  );
}