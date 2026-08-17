import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useNotifications } from '../../hooks/useNotifications';
import NotificationItem from './NotificationItem';
import EmptyState from '../common/EmptyState';

interface NotificationDropdownProps {
  onClose: () => void;
}

export default function NotificationDropdown({ onClose }: NotificationDropdownProps) {
  const { data: notifications, isLoading } = useNotifications();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose();
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [onClose]);

  const recent = notifications?.slice(0, 5) || [];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="absolute right-0 top-full z-30 mt-2 w-80 rounded-xl border border-[var(--color-border)] bg-white p-2 card-shadow-hover"
    >
      <div className="flex items-center justify-between px-3 py-2">
        <span className="text-sm font-semibold text-[var(--color-text)]">Notifications</span>
      </div>

      <div className="max-h-72 overflow-y-auto">
        {isLoading ? (
          <p className="px-3 py-4 text-xs text-[var(--color-text-muted)]">Loading...</p>
        ) : recent.length === 0 ? (
          <EmptyState title="No notifications" />
        ) : (
          recent.map((n: any) => <NotificationItem key={n._id} notification={n} compact />)
        )}
      </div>

      <Link
        to="/notifications"
        onClick={onClose}
        className="block rounded-lg py-2 text-center text-xs font-medium text-[var(--color-primary)] hover:bg-[var(--color-accent)]"
      >
        View All Notifications
      </Link>
    </motion.div>
  );
}