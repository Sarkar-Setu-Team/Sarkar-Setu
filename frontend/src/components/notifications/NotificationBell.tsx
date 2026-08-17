import { Bell } from 'lucide-react';
import { useNotifications } from '../../hooks/useNotifications';

interface NotificationBellProps {
  onClick: () => void;
}

export default function NotificationBell({ onClick }: NotificationBellProps) {
  const { data: notifications } = useNotifications();
  const unreadCount = notifications?.filter((n: any) => !n.isRead).length || 0;

  return (
    <button onClick={onClick} className="relative text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">
      <Bell size={20} />
      {unreadCount > 0 && (
        <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-danger)] text-[9px] font-bold text-white">
          {unreadCount}
        </span>
      )}
    </button>
  );
}