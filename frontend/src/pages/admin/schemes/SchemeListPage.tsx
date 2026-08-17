import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import DataTable from '../../../components/admin/DataTable';
import { useSchemes } from '../../../hooks/useSchemes';
import Loader from '../../../components/common/Loader';

export default function SchemeListPage() {
  const { data: schemes, isLoading } = useSchemes();
  const navigate = useNavigate();

  const columns = [
    { key: 'name', label: 'Scheme Name' },
    { key: 'category', label: 'Category' },
    { key: 'applicableRegionType', label: 'Region', render: (row: any) => (row.applicableRegionType === 'central' ? 'All India' : 'State-Specific') },
  ];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Schemes</h1>
            <Link to="/admin/schemes/new" className="rounded-lg gradient-primary px-4 py-2 text-sm font-medium text-white">
              + Add Scheme
            </Link>
          </div>
          {isLoading ? <Loader /> : (
            <DataTable columns={columns} data={schemes || []} onRowClick={(row) => navigate(`/admin/schemes/${row._id}/edit`)} />
          )}
        </main>
      </div>
    </div>
  );
}