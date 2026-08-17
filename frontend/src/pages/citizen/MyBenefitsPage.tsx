import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import EligibleSchemesList from '../../components/dashboard/EligibleSchemesList';
import QuickStatsRow from '../../components/dashboard/QuickStatsRow';
import { useAllEligibleSchemes } from '../../hooks/useEligibility';
import { useDocuments } from '../../hooks/useDocuments';
import { useNotifications } from '../../hooks/useNotifications';
import { useRenewals } from '../../hooks/useRenewals';

export default function MyBenefitsPage() {
  const { data: eligibleSchemes, isLoading } = useAllEligibleSchemes();
  const { data: documents } = useDocuments();
  const { data: notifications } = useNotifications();
  const { data: renewals } = useRenewals();

  const documentsVerified = documents?.filter((d: any) => d.status === 'available').length || 0;
  const unreadNotifications = notifications?.filter((n: any) => !n.isRead).length || 0;
  const renewalsPending = renewals?.filter((r: any) => r.status === 'pending').length || 0;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">My Benefits</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">All schemes you're currently eligible for</p>

        <div className="mt-6">
          <QuickStatsRow
            quizzesOrChecks={eligibleSchemes?.length || 0}
            documentsVerified={documentsVerified}
            notifications={unreadNotifications}
            renewalsPending={renewalsPending}
          />
        </div>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
          <EligibleSchemesList schemes={eligibleSchemes} isLoading={isLoading} />
        </motion.div>
      </main>
      <Footer />
    </>
  );
}