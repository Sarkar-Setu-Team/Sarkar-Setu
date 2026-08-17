import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Tabs from '../../components/common/Tabs';
import Loader from '../../components/common/Loader';
import EligibilityBadge from '../../components/scheme/EligibilityBadge';
import { useSchemeDetail } from '../../hooks/useSchemes';
import { useEligibilityCheck } from '../../hooks/useEligibility';
import { useReadiness } from '../../hooks/useDocuments';
import DocumentChecklist from '../../components/documents/DocumentChecklist';

export default function SchemeDetailPage() {
  const { id } = useParams();
  const { data: scheme, isLoading: schemeLoading } = useSchemeDetail(id!);
  const { data: eligibility, isLoading: eligLoading } = useEligibilityCheck(id!);
  const { data: readiness } = useReadiness(id!);

  if (schemeLoading || !scheme) return <Loader fullScreen />;

  const tabs = [
    {
      label: 'Overview',
      content: <p className="text-sm leading-relaxed text-[var(--color-text)]">{scheme.description}</p>,
    },
    {
      label: 'Benefits',
      content: <p className="text-sm leading-relaxed text-[var(--color-text)]">{scheme.benefitDetails}</p>,
    },
    {
      label: 'Documents Required',
      content: <DocumentChecklist schemeId={id!} readiness={readiness} />,
    },
  ];

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-primary)]">{scheme.category}</p>
              <h1 className="mt-1 text-2xl font-bold text-[var(--color-text)]">{scheme.name}</h1>
            </div>
            {!eligLoading && eligibility && <EligibilityBadge result={eligibility.result} />}
          </div>

          <div className="mt-6 flex gap-3">
            <Link
              to={`/schemes/${id}/eligibility`}
              className="rounded-lg gradient-primary px-5 py-2.5 text-sm font-medium text-white"
            >
              Check Full Eligibility
            </Link>
            <Link
              to="/voice-assistant"
              className="rounded-lg border border-[var(--color-border)] px-5 py-2.5 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              🎙️ Ask AI Assistant
            </Link>
          </div>

          <div className="mt-8">
            <Tabs tabs={tabs} />
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  );
}