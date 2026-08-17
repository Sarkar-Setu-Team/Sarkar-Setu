import { motion } from 'framer-motion';
import UrgencyIndicator from './UrgencyIndicator';
import { formatDate } from '../../lib/utils';

interface Deadline {
  id: string;
  title: string;
  deadlineDate: string;
  daysRemaining: number;
  status: 'safe' | 'approaching' | 'urgent';
}

export default function DeadlineCard({ deadline }: { deadline: Deadline }) {
  const date = new Date(deadline.deadlineDate);
  const day = date.getDate();
  const month = date.toLocaleString('en-IN', { month: 'short' }).toUpperCase();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ x: 2 }}
      className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4 card-shadow"
    >
      <div className="flex min-w-[52px] flex-col items-center rounded-lg bg-[var(--color-saffron)] px-3 py-2 text-white">
        <b className="text-lg leading-none">{day}</b>
        <span className="text-[9px]">{month}</span>
      </div>

      <div className="flex-1">
        <b className="block text-sm font-semibold text-[var(--color-text)]">{deadline.title}</b>
        <span className="text-xs text-[var(--color-text-muted)]">{formatDate(deadline.deadlineDate)}</span>
      </div>

      <UrgencyIndicator status={deadline.status} daysRemaining={deadline.daysRemaining} />
    </motion.div>
  );
}