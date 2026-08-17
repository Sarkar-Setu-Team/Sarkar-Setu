import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../../components/common/Navbar';
import Footer from '../../components/common/Footer';
import Loader from '../../components/common/Loader';
import EligibilityBreakdown from '../../components/scheme/EligibilityBreakdown';
import { useEligibilityCheck } from '../../hooks/useEligibility';
import { useSchemeDetail } from '../../hooks/useSchemes';
import { CheckCircle, XCircle, HelpCircle } from 'lucide-react';

const RESULT_CONFIG = {
  eligible: { icon: CheckCircle, color: 'var(--color-success)', bg: '#E6F4EA', label: 'You are Eligible' },
  not_eligible: { icon: XCircle, color: 'var(--color-danger)', bg: '#FBEAEA', label: 'You are Not Eligible' },
  more_info_required: { icon: HelpCircle, color: 'var(--color-warning)', bg: '#FFF4E0', label: 'More Information Needed' },
};

export default function EligibilityResultPage() {
  const { id } = useParams();
  const { data: scheme } = useSchemeDetail(id!);
  const { data: eligibility, isLoading } = useEligibilityCheck(id!);

  if (isLoading || !eligibility) return <Loader fullScreen />;

  const config = RESULT_CONFIG[eligibility.result as keyof typeof RESULT_CONFIG];
  const Icon = config.icon;

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-[var(--color-border)] bg-white p-8 text-center card-shadow-hover"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full"
            style={{ backgroundColor: config.bg }}
          >
            <Icon size={28} style={{ color: config.color }} />
          </motion.div>

          <h1 className="text-xl font-bold" style={{ color: config.color }}>{config.label}</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">{scheme?.name}</p>

          {eligibility.breakdown && (
            <div className="mt-8 text-left">
              <EligibilityBreakdown breakdown={eligibility.breakdown} />
            </div>
          )}

          {eligibility.missingFields && eligibility.missingFields.length > 0 && (
            <div className="mt-6 rounded-lg bg-[#FFF4E0] p-4 text-left text-sm text-[var(--color-text)]">
              Please complete these profile fields to check eligibility: <b>{eligibility.missingFields.join(', ')}</b>
            </div>
          )}
        </motion.div>
      </main>
      <Footer />
    </>
  );
}