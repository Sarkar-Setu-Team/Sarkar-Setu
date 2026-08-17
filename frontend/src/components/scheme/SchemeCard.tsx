import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface Scheme {
  _id: string;
  name: string;
  description: string;
  category: string;
  benefitType: string;
}

const CATEGORY_STYLE: Record<string, { icon: string; bg: string }> = {
  Education: { icon: '🎓', bg: '#E7F0FB' },
  Housing: { icon: '🏠', bg: '#E6F4EA' },
  Employment: { icon: '🌟', bg: '#F1E9FB' },
};

export default function SchemeCard({ scheme }: { scheme: Scheme }) {
  const style = CATEGORY_STYLE[scheme.category] || { icon: '📋', bg: '#E8F5F1' };

  return (
    <Link to={`/schemes/${scheme._id}`}>
      <motion.div
        whileHover={{ y: -4 }}
        className="rounded-2xl border border-[var(--color-border)] bg-white p-5 card-shadow transition-shadow hover:card-shadow-hover"
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl text-lg" style={{ backgroundColor: style.bg }}>
          {style.icon}
        </div>
        <h3 className="text-sm font-semibold text-[var(--color-text)]">{scheme.name}</h3>
        <p className="mt-1.5 line-clamp-2 text-xs text-[var(--color-text-muted)]">{scheme.description}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="rounded-full bg-[var(--color-accent)] px-2.5 py-1 text-[10px] font-medium text-[var(--color-primary-dark)]">
            {scheme.category}
          </span>
          <span className="text-[10px] text-[var(--color-text-muted)]">{scheme.benefitType}</span>
        </div>
      </motion.div>
    </Link>
  );
}