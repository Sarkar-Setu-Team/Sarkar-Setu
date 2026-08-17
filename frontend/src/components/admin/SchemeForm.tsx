import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface SchemeFormData {
  name: string;
  slug: string;
  description: string;
  benefitDetails: string;
  category: string;
  benefitType: string;
  applicableStates: string[];
  applicableRegionType: 'central' | 'state';
}

interface SchemeFormProps {
  initialData?: Partial<SchemeFormData>;
  onSave: (data: SchemeFormData) => void;
  isSaving: boolean;
}

export default function SchemeForm({ initialData, onSave, isSaving }: SchemeFormProps) {
  const [form, setForm] = useState<SchemeFormData>({
    name: '',
    slug: '',
    description: '',
    benefitDetails: '',
    category: '',
    benefitType: '',
    applicableStates: [],
    applicableRegionType: 'central',
  });

  useEffect(() => {
    if (initialData) setForm((prev) => ({ ...prev, ...initialData }));
  }, [initialData]);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSave(form); }} className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <input
        required placeholder="Scheme Name" value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value, slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <input
        required placeholder="Slug (auto-generated)" value={form.slug} readOnly
        className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-accent)] px-4 py-2.5 text-sm text-[var(--color-text-muted)]"
      />
      <textarea
        required placeholder="Description" rows={3} value={form.description}
        onChange={(e) => setForm({ ...form, description: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />
      <textarea
        required placeholder="Benefit Details" rows={3} value={form.benefitDetails}
        onChange={(e) => setForm({ ...form, benefitDetails: e.target.value })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      />

      <div className="grid grid-cols-2 gap-4">
        <select
          required value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        >
          <option value="">Select Category</option>
          <option value="Education">Education</option>
          <option value="Housing">Housing</option>
          <option value="Employment">Employment</option>
          <option value="Health">Health</option>
          <option value="Agriculture">Agriculture</option>
        </select>
        <input
          required placeholder="Benefit Type (e.g. Scholarship)" value={form.benefitType}
          onChange={(e) => setForm({ ...form, benefitType: e.target.value })}
          className="rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        />
      </div>

      <select
        value={form.applicableRegionType}
        onChange={(e) => setForm({ ...form, applicableRegionType: e.target.value as 'central' | 'state' })}
        className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
      >
        <option value="central">Central Scheme (All India)</option>
        <option value="state">State-Specific Scheme</option>
      </select>

      {form.applicableRegionType === 'state' && (
        <input
          placeholder="Applicable States (comma-separated)"
          value={form.applicableStates.join(', ')}
          onChange={(e) => setForm({ ...form, applicableStates: e.target.value.split(',').map((s) => s.trim()) })}
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        />
      )}

      <motion.button whileTap={{ scale: 0.98 }} disabled={isSaving} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {isSaving ? 'Saving...' : 'Save Scheme'}
      </motion.button>
    </form>
  );
}