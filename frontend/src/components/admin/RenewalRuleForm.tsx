import { useState } from 'react';
import { motion } from 'framer-motion';

interface RenewalRuleFormProps {
  schemeId: string;
  onSave: (data: { schemeId: string; renewalCycleMonths: number; reminderDaysBefore: number[] }) => void;
  isSaving: boolean;
}

export default function RenewalRuleForm({ schemeId, onSave, isSaving }: RenewalRuleFormProps) {
  const [renewalCycleMonths, setRenewalCycleMonths] = useState(12);
  const [reminderDays, setReminderDays] = useState('15, 7, 1');

  const handleSave = () => {
    onSave({
      schemeId,
      renewalCycleMonths,
      reminderDaysBefore: reminderDays.split(',').map((d) => Number(d.trim())),
    });
  };

  return (
    <div className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Renewal Cycle (months)</label>
        <input
          type="number" value={renewalCycleMonths}
          onChange={(e) => setRenewalCycleMonths(Number(e.target.value))}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Reminder Days Before (comma-separated)</label>
        <input
          value={reminderDays}
          onChange={(e) => setReminderDays(e.target.value)}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        />
      </div>
      <motion.button whileTap={{ scale: 0.98 }} onClick={handleSave} disabled={isSaving} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {isSaving ? 'Saving...' : 'Save Renewal Rule'}
      </motion.button>
    </div>
  );
}