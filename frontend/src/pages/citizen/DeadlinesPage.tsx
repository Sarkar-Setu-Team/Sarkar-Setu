import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import DeadlineTimeline from '../../components/deadlines/DeadlineTimeline';
import { useDeadlines } from '../../hooks/useDeadlines';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';

export default function DeadlinesPage() {
  const { data: deadlines, isLoading } = useDeadlines();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-10">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Deadlines</h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">Never miss an application deadline</p>

        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6">
          {isLoading ? (
            <Loader />
          ) : !deadlines || deadlines.length === 0 ? (
            <EmptyState title="No upcoming deadlines" description="You're all caught up." />
          ) : (
            <DeadlineTimeline deadlines={deadlines} />
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}