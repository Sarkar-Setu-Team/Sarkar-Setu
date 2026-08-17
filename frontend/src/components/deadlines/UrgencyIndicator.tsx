import { DEADLINE_STATUS_COLORS } from '../../lib/constants';

const STATUS_LABELS: Record<string, string> = {
  safe: 'Safe',
  approaching: 'Approaching',
  urgent: 'Urgent',
};

const STATUS_EMOJI: Record<string, string> = {
  safe: '🟢',
  approaching: '🟡',
  urgent: '🔴',
};

interface UrgencyIndicatorProps {
  status: 'safe' | 'approaching' | 'urgent';
  daysRemaining: number;
}

export default function UrgencyIndicator({ status, daysRemaining }: UrgencyIndicatorProps) {
  return (
    <div className="text-right">
      <p className="text-xs font-bold" style={{ color: DEADLINE_STATUS_COLORS[status] }}>
        {STATUS_EMOJI[status]} {daysRemaining} Days Left
      </p>
      <p className="text-[10px] text-[var(--color-text-muted)]">{STATUS_LABELS[status]}</p>
    </div>
  );
}