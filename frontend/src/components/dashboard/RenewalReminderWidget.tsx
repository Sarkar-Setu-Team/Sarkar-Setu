import { motion } from 'framer-motion';
import EmptyState from '../common/EmptyState';
import SkeletonLoader from '../common/SkeletonLoader';
import { daysUntil, formatDate } from '../../lib/utils';

interface RenewalItem {
  _id: string;
  schemeId: { name: string };
  renewalDueDate: string;
}

export default function RenewalReminderWidget({ renewals, isLoading }: { renewals?: RenewalItem[]; isLoading: boolean }) {
  if (isLoading) return <SkeletonLoader className="h-20 w-full" />;

  if (!renewals || renewals.length === 0) {
    return <EmptyState title="No renewals due" description="Nothing needs renewing right now." />;
  }

  return (
    <div className="space-y-3">
      {renewals.slice(0, 3).map((r, i) => {
        const daysLeft = daysUntil(r.renewalDueDate);
        return (
          <motion.div
            key={r._id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center justify-between rounded-xl border border-[var(--color-border)] p-3.5"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#E6F4EA] text-base">🔄</div>
              <div>
                <b className="block text-xs font-semibold text-[var(--color-text)]">{r.schemeId?.name}</b>
                <span className="text-[11px] text-[var(--color-text-muted)]">Renewal Due: {formatDate(r.renewalDueDate)}</span>
              </div>
            </div>
            <span className="rounded-lg bg-[#FFF4E0] px-3 py-1.5 text-[11px] font-bold text-[var(--color-warning)]">
              {daysLeft} Days Left
            </span>
          </motion.div>
        );
      })}
    </div>
  );
}