import { useState } from 'react';
import { motion } from 'framer-motion';

interface DeadlineFormProps {
  schemeId: string;
  onSave: (data: { schemeId: string; title: string; deadlineDate: string; description?: string }) => void;
  isSaving: boolean;
}

export default function DeadlineForm({ schemeId, onSave, isSaving }: DeadlineFormProps) {
  const [form, setForm] = useState({ title: '', deadlineDate: '', description: '' });

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave({ schemeId, ...form }); }} className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <input
        required placeholder="Deadline Title (e.g. Application Deadline)" value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <input
        required type="date" value={form.deadlineDate}
        onChange={(e) => setForm({ ...form, deadlineDate: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <textarea
        placeholder="Description (optional)" rows={2} value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <motion.button whileTap={{ scale: 0.98 }} disabled={isSaving} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {isSaving ? 'Saving...' : 'Add Deadline'}
      </motion.button>
    </form>
  );
}