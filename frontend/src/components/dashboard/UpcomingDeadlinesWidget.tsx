import { motion } from 'framer-motion';
import EmptyState from '../common/EmptyState';
import SkeletonLoader from '../common/SkeletonLoader';
import { DEADLINE_STATUS_COLORS } from '../../lib/constants';

interface DeadlineItem {
  id: string;
  title: string;
  deadlineDate: string;
  daysRemaining: number;
  status: 'safe' | 'approaching' | 'urgent';
}

export default function UpcomingDeadlinesWidget({ deadlines, isLoading }: { deadlines?: DeadlineItem[]; isLoading: boolean }) {
  if (isLoading) return <SkeletonLoader className="h-32 w-full" />;

  if (!deadlines || deadlines.length === 0) {
    return <EmptyState title="No upcoming deadlines" description="You're all caught up." />;
  }

  return (
    <div>
      {deadlines.slice(0, 4).map((d, i) => {
        const date = new Date(d.deadlineDate);
        const day = date.getDate();
        const month = date.toLocaleString('en-IN', { month: 'short' }).toUpperCase();

        return (
          <motion.div
            key={d.id}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center gap-3 border-b border-[var(--color-border)] py-3 last:border-0"
          >
            <div className="flex min-w-[46px] flex-col items-center rounded-lg bg-[var(--color-saffron)] px-2.5 py-1.5 text-white">
              <b className="text-sm leading-none">{day}</b>
              <span className="text-[8px]">{month}</span>
            </div>
            <div className="flex-1">
              <b className="block text-xs font-semibold text-[var(--color-text)]">{d.title}</b>
              <span className="text-[11px] font-semibold" style={{ color: DEADLINE_STATUS_COLORS[d.status] }}>
                {d.daysRemaining} Days Left
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}