import { motion } from 'framer-motion';
import ProgressBar from '../common/ProgressBar';
import SkeletonLoader from '../common/SkeletonLoader';

interface ProfileData {
  age?: number;
  state?: string;
  occupation?: string;
  annualIncome?: number;
  category?: string;
}

const IMPORTANT_FIELDS: (keyof ProfileData)[] = ['age', 'state', 'occupation', 'annualIncome', 'category'];

export default function ProfileCompletionMeter({ profile, isLoading }: { profile?: ProfileData; isLoading: boolean }) {
  if (isLoading) return <SkeletonLoader className="h-20 w-full" />;

  const filledCount = IMPORTANT_FIELDS.filter((f) => profile?.[f] !== undefined && profile?.[f] !== '').length;
  const percent = Math.round((filledCount / IMPORTANT_FIELDS.length) * 100);

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-5 card-shadow">
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm font-semibold text-[var(--color-text)]">Profile Completion</span>
        <span className="text-sm font-bold text-[var(--color-primary)]">{percent}%</span>
      </div>
      <ProgressBar percent={percent} />
      {percent < 100 && (
        <p className="mt-2 text-xs text-[var(--color-text-muted)]">
          Complete your profile for more accurate eligibility results.
        </p>
      )}
    </motion.div>
  );
}