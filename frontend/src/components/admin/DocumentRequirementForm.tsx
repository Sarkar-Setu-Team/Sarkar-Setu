import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, X } from 'lucide-react';

interface DocRequirement {
  documentName: string;
  isMandatory: boolean;
}

interface DocumentRequirementFormProps {
  initialRequirements?: DocRequirement[];
  onSave: (requirements: DocRequirement[]) => void;
  isSaving: boolean;
}

export default function DocumentRequirementForm({ initialRequirements = [], onSave, isSaving }: DocumentRequirementFormProps) {
  const [requirements, setRequirements] = useState<DocRequirement[]>(
    initialRequirements.length > 0 ? initialRequirements : [{ documentName: '', isMandatory: true }]
  );

  const update = (i: number, updated: Partial<DocRequirement>) => {
    const next = [...requirements];
    next[i] = { ...next[i], ...updated };
    setRequirements(next);
  };

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <h3 className="mb-4 text-base font-semibold text-[var(--color-text)]">Document Requirements</h3>

      <div className="space-y-3">
        {requirements.map((req, i) => (
          <div key={i} className="flex items-center gap-3">
            <input
              value={req.documentName}
              onChange={(e) => update(i, { documentName: e.target.value })}
              placeholder="Document name (e.g. Aadhaar Card)"
              className="flex-1 rounded-lg border border-[var(--color-border)] px-3 py-2 text-sm"
            />
            <label className="flex items-center gap-1.5 text-xs text-[var(--color-text-muted)]">
              <input type="checkbox" checked={req.isMandatory} onChange={(e) => update(i, { isMandatory: e.target.checked })} />
              Mandatory
            </label>
            <button onClick={() => setRequirements(requirements.filter((_, idx) => idx !== i))}>
              <X size={15} className="text-[var(--color-danger)]" />
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={() => setRequirements([...requirements, { documentName: '', isMandatory: true }])}
        className="mt-4 flex items-center gap-1.5 text-xs font-medium text-[var(--color-primary)]"
      >
        <Plus size={14} /> Add Document
      </button>

      <motion.button whileTap={{ scale: 0.98 }} onClick={() => onSave(requirements)} disabled={isSaving} className="mt-6 w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {isSaving ? 'Saving...' : 'Save Requirements'}
      </motion.button>
    </div>
  );
}