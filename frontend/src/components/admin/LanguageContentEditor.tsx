import { useState } from 'react';
import { motion } from 'framer-motion';

interface LanguageContentItem {
  key: string;
  namespace: string;
  translations: { en: string; hi: string };
}

export default function LanguageContentEditor({ item, onSave }: { item: LanguageContentItem; onSave: (translations: { en: string; hi: string }) => void }) {
  const [translations, setTranslations] = useState(item.translations);

  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-white p-4">
      <p className="mb-3 text-xs font-semibold text-[var(--color-primary)]">{item.key}</p>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="mb-1 block text-[10px] font-medium text-[var(--color-text-muted)]">English</label>
          <input
            value={translations.en}
            onChange={(e) => setTranslations({ ...translations, en: e.target.value })}
            className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs"
          />
        </div>
        <div>
          <label className="mb-1 block text-[10px] font-medium text-[var(--color-text-muted)]">हिंदी</label>
          <input
            value={translations.hi}
            onChange={(e) => setTranslations({ ...translations, hi: e.target.value })}
            className="w-full rounded-lg border border-[var(--color-border)] px-3 py-2 text-xs"
          />
        </div>
      </div>
      <motion.button whileTap={{ scale: 0.97 }} onClick={() => onSave(translations)} className="mt-3 rounded-lg gradient-primary px-4 py-1.5 text-xs font-medium text-white">
        Save
      </motion.button>
    </div>
  );
}