import { X } from 'lucide-react';

interface Condition {
  field: string;
  operator: string;
  value: string;
}

interface RuleConditionRowProps {
  condition: Condition;
  onChange: (updated: Condition) => void;
  onRemove: () => void;
}

const FIELD_OPTIONS = ['age', 'annualIncome', 'state', 'category', 'occupation', 'isStudent', 'familySize'];
const OPERATOR_OPTIONS = [
  { value: 'equals', label: '=' },
  { value: 'not_equals', label: '≠' },
  { value: 'greater_than', label: '>' },
  { value: 'greater_than_equals', label: '≥' },
  { value: 'less_than', label: '<' },
  { value: 'less_than_equals', label: '≤' },
  { value: 'in', label: 'is one of' },
  { value: 'not_in', label: 'is not one of' },
];

export default function RuleConditionRow({ condition, onChange, onRemove }: RuleConditionRowProps) {
  return (
    <div className="flex items-center gap-2 rounded-lg bg-[var(--color-accent)] p-3">
      <select
        value={condition.field}
        onChange={(e) => onChange({ ...condition, field: e.target.value })}
        className="rounded-md border border-[var(--color-border)] bg-white px-2.5 py-1.5 text-xs"
      >
        {FIELD_OPTIONS.map((f) => <option key={f} value={f}>{f}</option>)}
      </select>

      <select
        value={condition.operator}
        onChange={(e) => onChange({ ...condition, operator: e.target.value })}
        className="rounded-md border border-[var(--color-border)] bg-white px-2.5 py-1.5 text-xs"
      >
        {OPERATOR_OPTIONS.map((op) => <option key={op.value} value={op.value}>{op.label}</option>)}
      </select>

      <input
        value={condition.value}
        onChange={(e) => onChange({ ...condition, value: e.target.value })}
        placeholder="Value"
        className="flex-1 rounded-md border border-[var(--color-border)] bg-white px-2.5 py-1.5 text-xs"
      />

      <button onClick={onRemove}><X size={15} className="text-[var(--color-danger)]" /></button>
    </div>
  );
}