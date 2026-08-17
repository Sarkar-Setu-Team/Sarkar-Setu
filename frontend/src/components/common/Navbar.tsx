// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { useTranslation } from 'react-i18next';
// import { Bell, Menu, X } from 'lucide-react';
// import { useAuth } from '../../hooks/useAuth';
// import { useNotifications } from '../../hooks/useNotifications';
// import LanguageSwitcher from './LanguageSwitcher';
// import NotificationDropdown from '../notifications/NotificationDropdown';
// import ThemeToggle from './ThemeToggle';
// const navItems = [
//   { key: 'dashboard', path: '/dashboard' },
//   { key: 'search', path: '/schemes' },
//   { key: 'benefits', path: '/benefits' },
//   { key: 'documents', path: '/documents' },
//   { key: 'voiceAssistant', path: '/voice-assistant' },
// ];

// export default function Navbar() {
//   const { t } = useTranslation();
//   const { user, logout } = useAuth();
//   const { data: notifications } = useNotifications();
//   const navigate = useNavigate();
//   const [mobileOpen, setMobileOpen] = useState(false);
//   const [notifOpen, setNotifOpen] = useState(false);

//   const unreadCount = notifications?.filter((n: any) => !n.isRead).length || 0;

//   return (
//     <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white">
//       <div className="flex items-center justify-between px-6 py-3.5">
//         <Link to="/dashboard" className="flex items-center gap-3">
//           <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--color-primary-light)] bg-[var(--color-accent)]">
//             <span className="text-lg">🏛️</span>
//           </div>
//           <div>
//             <p className="text-base font-bold text-[var(--color-primary-dark)]">सरकार सेतु</p>
//             <p className="text-[10px] text-[var(--color-text-muted)]">Sarkar Setu</p>
//           </div>
//         </Link>

//         {/* Simple click-through nav — each item routes directly, no nested menus */}
//         <nav className="hidden items-center gap-7 md:flex">
//           {navItems.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className="text-sm font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)]"
//             >
//               {t(`nav.${item.key}`)}
//             </Link>
//           ))}
//         </nav>

//         <div className="hidden items-center gap-4 md:flex">
          
//           <LanguageSwitcher />
//           <ThemeToggle />

//           <div className="relative">
//             <button onClick={() => setNotifOpen(!notifOpen)} className="relative text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">
//               <Bell size={20} />
//               {unreadCount > 0 && (
//                 <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-danger)] text-[9px] font-bold text-white">
//                   {unreadCount}
//                 </span>
//               )}
//             </button>
//             {notifOpen && <NotificationDropdown onClose={() => setNotifOpen(false)} />}
//           </div>

//           <button
//             onClick={() => navigate('/profile')}
//             className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-[var(--color-accent)]"
//           >
//             <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-[var(--color-primary-dark)]">
//               {user?.fullName?.charAt(0) || 'U'}
//             </div>
//             <span className="text-sm font-medium">{user?.fullName}</span>
//           </button>

//           <button onClick={logout} className="text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-danger)]">
//             {t('buttons.logout')}
//           </button>
//         </div>

//         <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
//           {mobileOpen ? <X size={22} /> : <Menu size={22} />}
//         </button>
//       </div>

//       {mobileOpen && (
//         <motion.div
//           initial={{ height: 0, opacity: 0 }}
//           animate={{ height: 'auto', opacity: 1 }}
//           className="overflow-hidden border-t border-[var(--color-border)] md:hidden"
//         >
//           <div className="flex flex-col gap-1 px-6 py-4">
//             {navItems.map((item) => (
//               <Link key={item.path} to={item.path} className="py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
//                 {t(`nav.${item.key}`)}
//               </Link>
//             ))}
//             <button onClick={logout} className="mt-2 py-2 text-left text-sm font-medium text-[var(--color-danger)]">
//               {t('buttons.logout')}
//             </button>
//           </div>
//         </motion.div>
//       )}

//       <div className="tricolor-bar" />
//     </header>
//   );
// }

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Bell, Menu, X } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { useNotifications } from '../../hooks/useNotifications';
import LanguageSwitcher from './LanguageSwitcher';
import ThemeToggle from './ThemeToggle';
import NotificationDropdown from '../notifications/NotificationDropdown';

const navItems = [
  { key: 'dashboard', path: '/dashboard' },
  { key: 'search', path: '/schemes' },
  { key: 'benefits', path: '/benefits' },
  { key: 'documents', path: '/documents' },
  { key: 'voiceAssistant', path: '/voice-assistant' },
];

export default function Navbar() {
  const { t } = useTranslation();
  const { user, logout } = useAuth();
  const { data: notifications } = useNotifications();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications?.filter((n: any) => !n.isRead).length || 0;

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-white">
      <div className="flex items-center justify-between px-6 py-3.5">
        <Link to="/dashboard" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-[var(--color-primary-light)] bg-[var(--color-accent)]">
            <span className="text-lg">🏛️</span>
          </div>
          <div>
            <p className="text-base font-bold text-[var(--color-primary-dark)]">सरकार सेतु</p>
            <p className="text-[10px] text-[var(--color-text-muted)]">Sarkar Setu</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="text-sm font-medium text-[var(--color-text)] transition-colors hover:text-[var(--color-primary)]"
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />

          <div className="relative">
            <button onClick={() => setNotifOpen(!notifOpen)} className="relative text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">
              <Bell size={20} />
              {unreadCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--color-danger)] text-[9px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </button>
            {notifOpen && <NotificationDropdown onClose={() => setNotifOpen(false)} />}
          </div>

          <button
            onClick={() => navigate('/profile')}
            className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-[var(--color-accent)]"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-sm font-bold text-[var(--color-primary-dark)]">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <span className="text-sm font-medium">{user?.fullName}</span>
          </button>

          <button onClick={logout} className="text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-danger)]">
            {t('buttons.logout')}
          </button>
        </div>

        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {mobileOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="overflow-hidden border-t border-[var(--color-border)] md:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {navItems.map((item) => (
              <Link key={item.path} to={item.path} className="py-2 text-sm font-medium" onClick={() => setMobileOpen(false)}>
                {t(`nav.${item.key}`)}
              </Link>
            ))}
            <div className="mt-2 flex items-center gap-3 py-2">
              <LanguageSwitcher />
              <ThemeToggle />
            </div>
            <button onClick={logout} className="mt-2 py-2 text-left text-sm font-medium text-[var(--color-danger)]">
              {t('buttons.logout')}
            </button>
          </div>
        </motion.div>
      )}

      <div className="tricolor-bar" />
    </header>
  );
}