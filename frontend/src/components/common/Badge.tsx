interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger';
}

const variants = {
  default: 'bg-[var(--color-accent)] text-[var(--color-primary-dark)]',
  success: 'bg-green-50 text-[var(--color-success)]',
  warning: 'bg-yellow-50 text-[var(--color-warning)]',
  danger: 'bg-red-50 text-[var(--color-danger)]',
};

export default function Badge({ children, variant = 'default' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
}