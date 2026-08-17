import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import AnalyticsChart from '../../../components/admin/AnalyticsChart';
import api from '../../../services/api';
import Loader from '../../../components/common/Loader';

export default function AnalyticsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics-eligibility-by-category'],
    queryFn: async () => (await api.get('/analytics/eligibility-by-category')).data,
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Platform Analytics</h1>
          {isLoading ? <Loader /> : <AnalyticsChart data={data || []} />}
        </main>
      </div>
    </div>
  );
}