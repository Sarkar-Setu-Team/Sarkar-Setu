import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import DataTable from '../../../components/admin/DataTable';
import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import Loader from '../../../components/common/Loader';
import { formatDate } from '../../../lib/utils';

export default function DeadlineManagerPage() {
  const { data: deadlines, isLoading } = useQuery({
    queryKey: ['all-deadlines'],
    queryFn: async () => (await api.get('/deadlines/all')).data,
  });

  const columns = [
    { key: 'title', label: 'Title' },
    { key: 'schemeId.name', label: 'Scheme', render: (row: any) => row.schemeId?.name || '—' },
    { key: 'deadlineDate', label: 'Deadline', render: (row: any) => formatDate(row.deadlineDate) },
  ];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Deadlines</h1>
          {isLoading ? <Loader /> : <DataTable columns={columns} data={deadlines || []} />}
        </main>
      </div>
    </div>
  );
}