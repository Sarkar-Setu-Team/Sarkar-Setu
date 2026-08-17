import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';

interface DashboardHeroProps {
  eligibleCount: number;
  applicationsCount: number;
  missingDocsCount: number;
  deadlinesCount: number;
}

export default function DashboardHero({ eligibleCount, applicationsCount, missingDocsCount, deadlinesCount }: DashboardHeroProps) {
  const { t } = useTranslation('dashboard');
  const { user } = useAuth();

  const stats = [
    { icon: '🎯', bg: '#E6F4EA', value: eligibleCount, label: t('stats.eligible') },
    { icon: '📋', bg: '#E7F0FB', value: applicationsCount, label: t('stats.applications') },
    { icon: '📄', bg: '#FFF4E0', value: missingDocsCount, label: t('stats.missingDocs') },
    { icon: '⏰', bg: '#FBEAEA', value: deadlinesCount, label: t('stats.deadlines') },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-surface)] via-[var(--color-accent)] to-white p-8 card-shadow">
      <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white opacity-40 blur-2xl" />
      <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-text)]">
            {t('welcome_message')} <span className="text-gradient-primary">{t('welcome_highlight')}</span>
          </h1>
          <p className="mt-2 max-w-lg text-sm text-[var(--color-text-muted)]">
            {t('welcome_subtitle', { name: user?.fullName?.split(' ')[0] || '' })}
          </p>
          <div className="mt-7 flex flex-wrap gap-8">
            {stats.map((stat, i) => (
              <motion.div key={stat.label} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl text-base" style={{ backgroundColor: stat.bg }}>{stat.icon}</div>
                <div>
                  <p className="text-xl font-bold text-[var(--color-text)]">{stat.value}</p>
                  <p className="text-[11px] text-[var(--color-text-muted)]">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
        <motion.div animate={{ y: [0, -8, 0] }} transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }} className="hidden flex-shrink-0 lg:block">
          <span className="text-8xl opacity-90">🏛️</span>
        </motion.div>
      </div>
    </motion.div>
  );
}