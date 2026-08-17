import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import DataTable from '../../../components/admin/DataTable';
import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import Loader from '../../../components/common/Loader';

export default function RenewalRuleManagerPage() {
  const { data: renewals, isLoading } = useQuery({
    queryKey: ['all-renewals'],
    queryFn: async () => (await api.get('/renewals/all')).data,
  });

  const columns = [
    { key: 'userId.fullName', label: 'Citizen', render: (row: any) => row.userId?.fullName || '—' },
    { key: 'schemeId.name', label: 'Scheme', render: (row: any) => row.schemeId?.name || '—' },
    { key: 'status', label: 'Status' },
  ];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Renewal Management</h1>
          {isLoading ? <Loader /> : <DataTable columns={columns} data={renewals || []} />}
        </main>
      </div>
    </div>
  );
}