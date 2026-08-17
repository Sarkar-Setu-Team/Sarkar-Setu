import { useQuery } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { Users, FileStack, CheckCircle2, FolderCheck } from 'lucide-react';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminTopbar from '../../components/admin/AdminTopbar';
import StatCard from '../../components/common/StatCard';
import adminService from '../../services/adminService';
import Loader from '../../components/common/Loader';

export default function AdminDashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-dashboard-stats'],
    queryFn: adminService.getDashboardStats,
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Dashboard Overview</h1>

          {isLoading ? (
            <Loader />
          ) : (
            <motion.div
              initial="hidden"
              animate="show"
              variants={{ hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.06 } } }}
              className="grid grid-cols-2 gap-4 lg:grid-cols-4"
            >
              <StatCard icon={Users} value={stats?.totalCitizens ?? 0} label="Total Citizens" />
              <StatCard icon={FileStack} value={stats?.activeSchemes ?? 0} label="Active Schemes" />
              <StatCard icon={CheckCircle2} value={stats?.eligibilityChecks ?? 0} label="Eligibility Checks" />
              <StatCard icon={FolderCheck} value={stats?.documentsVerified ?? 0} label="Documents Verified" />
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}