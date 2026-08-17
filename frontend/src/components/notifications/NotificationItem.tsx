import { motion } from 'framer-motion';
import { Bell, Clock, RefreshCw, CheckCircle2, Megaphone } from 'lucide-react';
import { formatDate } from '../../lib/utils';

interface Notification {
  _id: string;
  title: string;
  message: string;
  type: 'deadline' | 'renewal' | 'eligibility' | 'system' | 'broadcast';
  isRead: boolean;
  createdAt: string;
}

const TYPE_ICON: Record<string, any> = {
  deadline: Clock,
  renewal: RefreshCw,
  eligibility: CheckCircle2,
  system: Bell,
  broadcast: Megaphone,
};

interface NotificationItemProps {
  notification: Notification;
  onRead?: () => void;
  compact?: boolean;
}

export default function NotificationItem({ notification, onRead, compact = false }: NotificationItemProps) {
  const Icon = TYPE_ICON[notification.type] || Bell;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onRead}
      className={`flex cursor-pointer gap-3 rounded-lg px-3 py-3 transition-colors hover:bg-[var(--color-accent)] ${
        !notification.isRead ? 'bg-[var(--color-accent)]/40' : ''
      } ${compact ? '' : 'border border-[var(--color-border)]'}`}
    >
      <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)]">
        <Icon size={14} className="text-[var(--color-primary)]" />
      </div>
      <div className="flex-1">
        <p className="text-xs font-semibold text-[var(--color-text)]">{notification.title}</p>
        <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">{notification.message}</p>
        <p className="mt-1 text-[10px] text-[var(--color-text-muted)]">{formatDate(notification.createdAt)}</p>
      </div>
      {!notification.isRead && <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-[var(--color-primary)]" />}
    </motion.div>
  );
}