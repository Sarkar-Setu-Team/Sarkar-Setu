import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import NotificationItem from '../../components/notifications/NotificationItem';
import { useNotifications, useMarkNotificationRead } from '../../hooks/useNotifications';
import notificationService from '../../services/notificationService';
import { useQueryClient } from '@tanstack/react-query';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function NotificationsPage() {
  const { data: notifications, isLoading } = useNotifications();
  const { mutate: markRead } = useMarkNotificationRead();
  const queryClient = useQueryClient();

  const handleMarkAllRead = async () => {
    await notificationService.markAllRead();
    queryClient.invalidateQueries({ queryKey: ['notifications'] });
  };

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-10">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-[var(--color-text)]">Notifications</h1>
          <button onClick={handleMarkAllRead} className="text-xs font-medium text-[var(--color-primary)]">
            Mark all as read
          </button>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-2">
          {isLoading ? (
            <Loader />
          ) : !notifications || notifications.length === 0 ? (
            <EmptyState title="No notifications" description="You're all caught up." />
          ) : (
            notifications.map((n: any) => (
              <NotificationItem key={n._id} notification={n} onRead={() => markRead(n._id)} />
            ))
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}