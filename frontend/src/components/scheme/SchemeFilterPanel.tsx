// const CATEGORIES = ['All', 'Education', 'Housing', 'Employment', 'Health', 'Agriculture'];

// interface SchemeFilterPanelProps {
//   active: string;
//   onChange: (category: string) => void;
// }

// export default function SchemeFilterPanel({ active, onChange }: SchemeFilterPanelProps) {
//   return (
//     <div className="flex flex-wrap gap-2">
//       {CATEGORIES.map((cat) => {
//         const value = cat === 'All' ? '' : cat;
//         const isActive = active === value;
//         return (
//           <button
//             key={cat}
//             onClick={() => onChange(value)}
//             className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
//               isActive
//                 ? 'gradient-primary text-white'
//                 : 'border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'
//             }`}
//           >
//             {cat}
//           </button>
//         );
//       })}
//     </div>
//   );
// }

import { useTranslation } from 'react-i18next';

const CATEGORY_KEYS = ['all', 'education', 'housing', 'employment', 'health', 'agriculture'];

interface SchemeFilterPanelProps {
  active: string;
  onChange: (category: string) => void;
}

export default function SchemeFilterPanel({ active, onChange }: SchemeFilterPanelProps) {
  const { t } = useTranslation('schemes');

  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORY_KEYS.map((key) => {
        const value = key === 'all' ? '' : t(`categories.${key}`, { lng: 'en' }); // stored value stays English for DB filtering
        const isActive = active === value;
        return (
          <button
            key={key}
            onClick={() => onChange(value)}
            className={`rounded-full px-4 py-1.5 text-xs font-medium transition-colors ${
              isActive ? 'gradient-primary text-white' : 'border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)]'
            }`}
          >
            {t(`categories.${key}`)}
          </button>
        );
      })}
    </div>
  );
}
