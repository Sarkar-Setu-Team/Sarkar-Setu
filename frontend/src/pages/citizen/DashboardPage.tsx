import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import DashboardHero from '../../components/dashboard/DashboardHero';
import EligibleSchemesList from '../../components/dashboard/EligibleSchemesList';
import DocumentReadinessWidget from '../../components/dashboard/DocumentReadinessWidget';
import UpcomingDeadlinesWidget from '../../components/dashboard/UpcomingDeadlinesWidget';
import RenewalReminderWidget from '../../components/dashboard/RenewalReminderWidget';
import { useAllEligibleSchemes } from '../../hooks/useEligibility';
import { useDeadlines } from '../../hooks/useDeadlines';
import { useRenewals } from '../../hooks/useRenewals';
import { useDocuments } from '../../hooks/useDocuments';

export default function DashboardPage() {
  const { t } = useTranslation(['dashboard', 'common']);
  const { data: eligibleSchemes, isLoading: schemesLoading } = useAllEligibleSchemes();
  const { data: deadlines, isLoading: deadlinesLoading } = useDeadlines();
  const { data: renewals, isLoading: renewalsLoading } = useRenewals();
  const { data: documents } = useDocuments();

  const missingDocsCount = documents?.filter((d: any) => d.status === 'missing').length || 0;
  const availableCount = documents?.filter((d: any) => d.status === 'available').length || 0;

  // Fixed: this was hardcoded to 72% before — now computed from real document data
  const overallReadiness = {
    totalRequired: documents?.length || 0,
    available: availableCount,
    missing: missingDocsCount,
    expiringSoon: documents?.filter((d: any) => d.status === 'expiring').length || 0,
    percent: documents?.length ? Math.round((availableCount / documents.length) * 100) : 0,
  };

  const features = [
    { icon: '⚙️', title: t('features.eligibility.title'), desc: t('features.eligibility.desc') },
    { icon: '📄', title: t('features.documents.title'), desc: t('features.documents.desc') },
    { icon: '⏰', title: t('features.deadlines.title'), desc: t('features.deadlines.desc') },
    { icon: '🔄', title: t('features.renewals.title'), desc: t('features.renewals.desc') },
    { icon: '🌐', title: t('features.language.title'), desc: t('features.language.desc') },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-8">
        <DashboardHero
          eligibleCount={eligibleSchemes?.length || 0}
          applicationsCount={eligibleSchemes?.length || 0}
          missingDocsCount={missingDocsCount}
          deadlinesCount={deadlines?.length || 0}
        />

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--color-text)]">{t('eligible_schemes')}</h3>
                <Link to="/schemes" className="text-xs font-medium text-[var(--color-primary)]">{t('common:buttons.viewAll')} →</Link>
              </div>
              <EligibleSchemesList schemes={eligibleSchemes} isLoading={schemesLoading} />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--color-text)]">{t('renewal_reminders')}</h3>
                <Link to="/renewals" className="text-xs font-medium text-[var(--color-primary)]">{t('common:buttons.viewAll')} →</Link>
              </div>
              <RenewalReminderWidget renewals={renewals} isLoading={renewalsLoading} />
            </motion.div>
          </div>

          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--color-text)]">{t('document_readiness')}</h3>
                <Link to="/documents" className="text-xs font-medium text-[var(--color-primary)]">{t('common:buttons.viewAll')} →</Link>
              </div>
              <DocumentReadinessWidget readiness={overallReadiness} isLoading={false} />
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-base font-semibold text-[var(--color-text)]">{t('upcoming_deadlines')}</h3>
                <Link to="/deadlines" className="text-xs font-medium text-[var(--color-primary)]">{t('common:buttons.viewAll')} →</Link>
              </div>
              <UpcomingDeadlinesWidget deadlines={deadlines} isLoading={deadlinesLoading} />
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 flex flex-wrap justify-between gap-6 rounded-2xl bg-[var(--color-accent)] p-6">
          {features.map((f) => (
            <div key={f.title} className="flex max-w-[210px] items-start gap-2.5">
              <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-white text-base">{f.icon}</div>
              <div>
                <b className="block text-xs font-semibold text-[var(--color-text)]">{f.title}</b>
                <span className="text-[11px] text-[var(--color-text-muted)]">{f.desc}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}