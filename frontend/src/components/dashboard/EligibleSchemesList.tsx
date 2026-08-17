import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SkeletonLoader from '../common/SkeletonLoader';
import EmptyState from '../common/EmptyState';
import ProgressBar from '../common/ProgressBar';
import { useReadiness } from '../../hooks/useDocuments';

interface EligibleScheme {
  schemeId: string;
  name: string;
  category: string;
}

const CATEGORY_ICONS: Record<string, { icon: string; bg: string }> = {
  Education: { icon: '🎓', bg: '#E7F0FB' },
  Housing: { icon: '🏠', bg: '#E6F4EA' },
  Employment: { icon: '🌟', bg: '#F1E9FB' },
};

function SchemeRow({ scheme }: { scheme: EligibleScheme }) {
  const { data: readiness } = useReadiness(scheme.schemeId);
  const style = CATEGORY_ICONS[scheme.category] || { icon: '📋', bg: '#E8F5F1' };

  return (
    <Link to={`/schemes/${scheme.schemeId}`} className="block">
      <motion.div whileHover={{ x: 2 }} className="flex items-center gap-4 border-b border-[var(--color-border)] py-4 last:border-0">
        <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl text-lg" style={{ backgroundColor: style.bg }}>
          {style.icon}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2.5">
            <b className="text-sm font-semibold text-[var(--color-text)]">{scheme.name}</b>
            <span className="rounded-full bg-[#E6F4EA] px-2.5 py-0.5 text-[10px] font-bold text-[var(--color-success)]">✓ Eligible</span>
          </div>
          <div className="mt-2 w-56">
            <ProgressBar percent={readiness?.percent || 0} />
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs font-semibold text-[var(--color-text)]">
            {readiness ? `${readiness.available}/${readiness.totalRequired}` : '—'} docs
          </p>
        </div>
      </motion.div>
    </Link>
  );
}

export default function EligibleSchemesList({ schemes, isLoading }: { schemes?: EligibleScheme[]; isLoading: boolean }) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        <SkeletonLoader className="h-16 w-full" />
        <SkeletonLoader className="h-16 w-full" />
        <SkeletonLoader className="h-16 w-full" />
      </div>
    );
  }

  if (!schemes || schemes.length === 0) {
    return <EmptyState title="No eligible schemes yet" description="Complete your profile so we can match you with schemes." />;
  }

  return <div>{schemes.map((s) => <SchemeRow key={s.schemeId} scheme={s} />)}</div>;
}