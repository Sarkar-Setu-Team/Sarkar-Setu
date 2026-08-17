import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import profileService from '../../services/profileService';

const STEPS = ['Basic Info', 'Location', 'Income & Category'];

// This profile data is exactly what the eligibility rule engine reads from —
// without it, the dashboard has nothing to evaluate schemes against.
export default function ProfileSetupPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    age: '',
    gender: '',
    occupation: '',
    isStudent: false,
    state: '',
    district: '',
    annualIncome: '',
    category: '',
    familySize: '',
  });
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: () =>
      profileService.updateProfile({
        ...form,
        age: Number(form.age),
        annualIncome: Number(form.annualIncome),
        familySize: Number(form.familySize),
      }),
    onSuccess: () => navigate('/dashboard'),
  });

  const handleNext = () => {
    if (step < STEPS.length - 1) setStep(step + 1);
    else mutation.mutate();
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--color-surface)] px-6 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-[var(--color-border)] bg-white p-8 card-shadow-hover">
        <div className="mb-8 flex items-center justify-between">
          {STEPS.map((label, i) => (
            <div key={label} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-semibold ${i <= step ? 'gradient-primary text-white' : 'bg-[var(--color-accent)] text-[var(--color-text-muted)]'}`}>
                  {i + 1}
                </div>
                <span className="mt-2 text-[10px] text-[var(--color-text-muted)]">{label}</span>
              </div>
              {i < STEPS.length - 1 && <div className="mx-2 h-0.5 flex-1 bg-[var(--color-border)]" />}
            </div>
          ))}
        </div>

        <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          {step === 0 && (
            <div className="space-y-4">
              <input type="number" placeholder="Age" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
              <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]">
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
              <input placeholder="Occupation" value={form.occupation} onChange={(e) => setForm({ ...form, occupation: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
              <label className="flex items-center gap-2 text-sm text-[var(--color-text)]">
                <input type="checkbox" checked={form.isStudent} onChange={(e) => setForm({ ...form, isStudent: e.target.checked })} />
                I am currently a student
              </label>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-4">
              <input placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
              <input placeholder="District" value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <input type="number" placeholder="Annual Income (₹)" value={form.annualIncome} onChange={(e) => setForm({ ...form, annualIncome: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
              <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]">
                <option value="">Select Category</option>
                <option value="General">General</option>
                <option value="OBC">OBC</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
              </select>
              <input type="number" placeholder="Family Size" value={form.familySize} onChange={(e) => setForm({ ...form, familySize: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" />
            </div>
          )}
        </motion.div>

        <motion.button whileTap={{ scale: 0.98 }} onClick={handleNext} disabled={mutation.isPending} className="mt-8 w-full rounded-lg gradient-primary py-3 text-sm font-medium text-white disabled:opacity-60">
          {step < STEPS.length - 1 ? 'Next' : mutation.isPending ? 'Saving...' : 'Finish Setup'}
        </motion.button>
      </div>
    </div>
  );
}