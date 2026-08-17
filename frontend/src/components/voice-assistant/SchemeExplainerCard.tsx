import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import aiService from '../../services/aiService';

interface SchemeExplainerCardProps {
  schemeId: string;
}

// Shown on EligibilityResultPage when result is "not_eligible" — gives an AI-generated
// plain-language explanation, built from the same breakdown data the rule engine produced.
export default function SchemeExplainerCard({ schemeId }: SchemeExplainerCardProps) {
  const { data, isLoading } = useQuery({
    queryKey: ['ai-explanation', schemeId],
    queryFn: () => aiService.explainEligibility(schemeId),
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-accent)] p-4"
    >
      <div className="mb-2 flex items-center gap-2">
        <Sparkles size={14} className="text-[var(--color-primary)]" />
        <span className="text-xs font-semibold text-[var(--color-primary-dark)]">AI Explanation</span>
      </div>
      <p className="text-sm text-[var(--color-text)]">
        {isLoading ? 'Generating explanation...' : data?.explanation}
      </p>
    </motion.div>
  );
}