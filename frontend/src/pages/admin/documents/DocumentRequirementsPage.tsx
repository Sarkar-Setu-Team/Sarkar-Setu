import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import DataTable from '../../../components/admin/DataTable';
import { useQuery } from '@tanstack/react-query';
import api from '../../../services/api';
import Loader from '../../../components/common/Loader';

export default function DocumentRequirementsPage() {
  const { data: requirements, isLoading } = useQuery({
    queryKey: ['all-document-requirements'],
    queryFn: async () => (await api.get('/document-requirements')).data,
  });

  const columns = [
    { key: 'documentName', label: 'Document Name' },
    { key: 'schemeId.name', label: 'Scheme', render: (row: any) => row.schemeId?.name || '—' },
    { key: 'isMandatory', label: 'Mandatory', render: (row: any) => (row.isMandatory ? 'Yes' : 'No') },
  ];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Document Requirements</h1>
          {isLoading ? <Loader /> : <DataTable columns={columns} data={requirements || []} />}
        </main>
      </div>
    </div>
  );
}