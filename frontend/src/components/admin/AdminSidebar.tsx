import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, FileStack, FolderCheck, CalendarClock,
  RefreshCcw, Users, Languages, Bell, BarChart3, ScrollText,
} from 'lucide-react';

const navItems = [
  { label: 'Overview', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Schemes', path: '/admin/schemes', icon: FileStack },
  { label: 'Documents', path: '/admin/documents', icon: FolderCheck },
  { label: 'Deadlines', path: '/admin/deadlines', icon: CalendarClock },
  { label: 'Renewals', path: '/admin/renewals', icon: RefreshCcw },
  { label: 'Users', path: '/admin/users', icon: Users },
  { label: 'Language Content', path: '/admin/content', icon: Languages },
  { label: 'Notifications', path: '/admin/notifications', icon: Bell },
  { label: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
  { label: 'Audit Logs', path: '/admin/audit-logs', icon: ScrollText },
];

export default function AdminSidebar() {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 h-screen w-[240px] border-r border-[var(--color-border)] bg-white">
      <div className="flex items-center gap-2 border-b border-[var(--color-border)] px-5 py-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg gradient-primary text-sm">🏛️</div>
        <div>
          <p className="text-sm font-bold text-[var(--color-primary-dark)]">Sarkar Setu</p>
          <p className="text-[10px] text-[var(--color-text-muted)]">Admin Portal</p>
        </div>
      </div>

      <nav className="mt-3 flex flex-col gap-0.5 px-3">
        {navItems.map((item) => {
          const active = location.pathname.startsWith(item.path);
          return (
            <Link key={item.path} to={item.path}>
              <motion.div
                whileHover={{ x: 2 }}
                className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm ${
                  active ? 'bg-[var(--color-accent)] font-medium text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'
                }`}
              >
                <item.icon size={16} />
                {item.label}
              </motion.div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}