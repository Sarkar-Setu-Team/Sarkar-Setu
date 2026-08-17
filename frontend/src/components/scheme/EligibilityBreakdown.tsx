import { motion } from 'framer-motion';
import { Check, X } from 'lucide-react';

interface ConditionBreakdown {
  field: string;
  requiredValue: unknown;
  actualValue: unknown;
  passed: boolean;
}

const FIELD_LABELS: Record<string, string> = {
  age: 'Age',
  annualIncome: 'Annual Income',
  state: 'State',
  category: 'Category',
  isStudent: 'Student Status',
  occupation: 'Occupation',
};

export default function EligibilityBreakdown({ breakdown }: { breakdown: ConditionBreakdown[] }) {
  return (
    <div className="space-y-2">
      {breakdown.map((condition, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.08 }}
          className="flex items-center justify-between border-b border-[var(--color-border)] py-2.5 text-sm last:border-0"
        >
          <span className="text-[var(--color-text)]">
            {FIELD_LABELS[condition.field] || condition.field}: required {String(condition.requiredValue)}, you have {String(condition.actualValue)}
          </span>
          {condition.passed ? (
            <span className="flex items-center gap-1 text-xs font-semibold text-[var(--color-success)]">
              <Check size={14} /> Passed
            </span>
          ) : (
            <span className="flex items-center gap-1 text-xs font-semibold text-[var(--color-danger)]">
              <X size={14} /> Failed
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}