import StatCard from '../common/StatCard';
import { GraduationCap, FileCheck, Bell, RefreshCw } from 'lucide-react';

interface QuickStatsRowProps {
  quizzesOrChecks: number;
  documentsVerified: number;
  notifications: number;
  renewalsPending: number;
}

// A secondary, denser stats strip used on pages other than the main hero dashboard
// (kept separate from DashboardHero's stats so it can be reused on e.g. MyBenefitsPage)
export default function QuickStatsRow({
  quizzesOrChecks,
  documentsVerified,
  notifications,
  renewalsPending,
}: QuickStatsRowProps) {
  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      <StatCard icon={GraduationCap} value={quizzesOrChecks} label="Eligibility Checks Done" />
      <StatCard icon={FileCheck} value={documentsVerified} label="Documents Verified" />
      <StatCard icon={Bell} value={notifications} label="Unread Notifications" />
      <StatCard icon={RefreshCw} value={renewalsPending} label="Renewals Pending" />
    </div>
  );
}