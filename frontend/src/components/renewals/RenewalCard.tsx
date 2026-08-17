import { motion } from 'framer-motion';
import RenewalStatusBadge from './RenewalStatusBadge';
import { formatDate, daysUntil } from '../../lib/utils';

interface Renewal {
  _id: string;
  schemeId: { name: string };
  renewalDueDate: string;
  status: 'pending' | 'renewed' | 'overdue';
  reminderEnabled: boolean;
}

interface RenewalCardProps {
  renewal: Renewal;
  onToggleReminder: (enabled: boolean) => void;
}

export default function RenewalCard({ renewal, onToggleReminder }: RenewalCardProps) {
  const daysLeft = daysUntil(renewal.renewalDueDate);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-2xl border border-[var(--color-border)] bg-white p-5 card-shadow"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#E6F4EA] text-base">🔄</div>
          <div>
            <b className="block text-sm font-semibold text-[var(--color-text)]">{renewal.schemeId?.name}</b>
            <span className="text-xs text-[var(--color-text-muted)]">Renewal Due: {formatDate(renewal.renewalDueDate)}</span>
          </div>
        </div>
        <RenewalStatusBadge status={renewal.status} daysLeft={daysLeft} />
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3">
        <label className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
          <input
            type="checkbox"
            checked={renewal.reminderEnabled}
            onChange={(e) => onToggleReminder(e.target.checked)}
          />
          Remind me before due date
        </label>
      </div>
    </motion.div>
  );
}