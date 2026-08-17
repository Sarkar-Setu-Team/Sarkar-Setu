import { useParams } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import SchemeForm from '../../../components/admin/SchemeForm';
import { useSchemeDetail } from '../../../hooks/useSchemes';
import adminService from '../../../services/adminService';
import Loader from '../../../components/common/Loader';
import { Link } from 'react-router-dom';

export default function SchemeEditPage() {
  const { id } = useParams();
  const { data: scheme, isLoading } = useSchemeDetail(id!);

  const mutation = useMutation({
    mutationFn: (data: any) => adminService.updateScheme(id!, data),
  });

  if (isLoading || !scheme) return <Loader fullScreen />;

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="max-w-2xl p-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Edit Scheme</h1>
            <div className="flex gap-4 text-xs font-medium text-[var(--color-primary)]">
              <Link to={`/admin/schemes/${id}/rules`}>Edit Eligibility Rules →</Link>
            </div>
          </div>
          <SchemeForm initialData={scheme} onSave={mutation.mutate} isSaving={mutation.isPending} />
        </main>
      </div>
    </div>
  );
}