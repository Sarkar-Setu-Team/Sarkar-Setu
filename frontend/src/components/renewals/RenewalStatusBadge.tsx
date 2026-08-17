interface RenewalStatusBadgeProps {
  status: 'pending' | 'renewed' | 'overdue';
  daysLeft: number;
}

const CONFIG = {
  pending: { bg: '#FFF4E0', color: 'var(--color-warning)' },
  renewed: { bg: '#E6F4EA', color: 'var(--color-success)' },
  overdue: { bg: '#FBEAEA', color: 'var(--color-danger)' },
};

export default function RenewalStatusBadge({ status, daysLeft }: RenewalStatusBadgeProps) {
  const config = CONFIG[status];
  const label = status === 'renewed' ? 'Renewed' : status === 'overdue' ? 'Overdue' : `${daysLeft} Days Left`;

  return (
    <span
      className="rounded-lg px-3 py-1.5 text-xs font-bold"
      style={{ backgroundColor: config.bg, color: config.color }}
    >
      {label}
    </span>
  );
}