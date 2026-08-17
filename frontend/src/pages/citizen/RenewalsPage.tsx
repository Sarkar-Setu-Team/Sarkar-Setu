import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import RenewalCard from '../../components/renewals/RenewalCard';
import { useRenewals, useToggleRenewalReminder } from '../../hooks/useRenewals';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function RenewalsPage() {
  const { data: renewals, isLoading } = useRenewals();
  const { mutate: toggleReminder } = useToggleRenewalReminder();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Renewals</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">Track and manage benefit renewals</p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-4">
          {isLoading ? (
            <Loader />
          ) : !renewals || renewals.length === 0 ? (
            <EmptyState title="No renewals due" description="Nothing needs renewing right now." />
          ) : (
            renewals.map((renewal: any) => (
              <RenewalCard
                key={renewal._id}
                renewal={renewal}
                onToggleReminder={(enabled) => toggleReminder({ id: renewal._id, enabled })}
              />
            ))
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}