import { Link } from 'react-router-dom';
import { Pencil } from 'lucide-react';
import { motion } from 'framer-motion';
import SkeletonLoader from '../common/SkeletonLoader';

interface ProfileData {
  fullName?: string;
  age?: number;
  occupation?: string;
  annualIncome?: number;
  state?: string;
}

export default function ProfileSummaryCard({ profile, isLoading }: { profile?: ProfileData; isLoading: boolean }) {
  if (isLoading) return <SkeletonLoader className="h-56 w-full" />;

  const rows = [
    { label: 'Name', value: profile?.fullName },
    { label: 'Age', value: profile?.age ? `${profile.age} Years` : '—' },
    { label: 'Occupation', value: profile?.occupation },
    { label: 'Annual Income', value: profile?.annualIncome ? `₹${profile.annualIncome.toLocaleString('en-IN')}` : '—' },
    { label: 'State', value: profile?.state },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-semibold text-[var(--color-text)]">Profile Summary</h3>
        <Link to="/profile" className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)]">
          <Pencil size={15} />
        </Link>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between text-sm">
            <span className="text-[var(--color-text-muted)]">{row.label}</span>
            <span className="font-medium text-[var(--color-text)]">{row.value || '—'}</span>
          </div>
        ))}
      </div>

      <Link to="/profile" className="mt-5 block w-full rounded-lg gradient-primary py-2.5 text-center text-sm font-medium text-white">
        View / Edit Profile
      </Link>
    </motion.div>
  );
}