import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import RuleConditionRow from './RuleConditionRow';

interface Condition {
  field: string;
  operator: string;
  value: string;
}

interface EligibilityRuleBuilderProps {
  schemeId: string;
  initialConditions?: Condition[];
  initialLogic?: 'AND' | 'OR';
  onSave: (data: { conditions: Condition[]; logic: 'AND' | 'OR'; requiredFields: string[] }) => void;
  isSaving: boolean;
}

export default function EligibilityRuleBuilder({
  schemeId: _schemeId,
  initialConditions = [],
  initialLogic = 'AND',
  onSave,
  isSaving,
}: EligibilityRuleBuilderProps) {
  const [conditions, setConditions] = useState<Condition[]>(
    initialConditions.length > 0 ? initialConditions : [{ field: 'age', operator: 'greater_than_equals', value: '' }]
  );
  const [logic, setLogic] = useState<'AND' | 'OR'>(initialLogic);

  const updateCondition = (index: number, updated: Condition) => {
    const next = [...conditions];
    next[index] = updated;
    setConditions(next);
  };

  const removeCondition = (index: number) => {
    setConditions(conditions.filter((_, i) => i !== index));
  };

  const addCondition = () => {
    setConditions([...conditions, { field: 'age', operator: 'equals', value: '' }]);
  };

  const handleSave = () => {
    const requiredFields = [...new Set(conditions.map((c) => c.field))];
    onSave({ conditions, logic, requiredFields });
  };

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <h3 className="mb-1 text-base font-semibold text-[var(--color-text)]">Eligibility Rule Builder</h3>
      <p className="mb-5 text-xs text-[var(--color-text-muted)]">
        Define the conditions a citizen's profile must meet to be marked eligible
      </p>

      <div className="mb-4 flex items-center gap-3">
        <span className="text-xs font-medium text-[var(--color-text-muted)]">Combine conditions with:</span>
        <div className="flex rounded-lg border border-[var(--color-border)] p-0.5">
          {(['AND', 'OR'] as const).map((option) => (
            <button
              key={option}
              onClick={() => setLogic(option)}
              className={`rounded-md px-3 py-1 text-xs font-semibold ${
                logic === option ? 'gradient-primary text-white' : 'text-[var(--color-text-muted)]'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {conditions.map((condition, i) => (
          <RuleConditionRow
            key={i}
            condition={condition}
            onChange={(updated) => updateCondition(i, updated)}
            onRemove={() => removeCondition(i)}
          />
        ))}
      </div>

      <button
        onClick={addCondition}
        className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[var(--color-primary)]"
      >
        <Plus size={14} /> Add Condition
      </button>

      <motion.button
        whileTap={{ scale: 0.98 }}
        onClick={handleSave}
        disabled={isSaving}
        className="mt-6 w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60"
      >
        {isSaving ? 'Saving Rules...' : 'Save Eligibility Rules'}
      </motion.button>
    </div>
  );
}