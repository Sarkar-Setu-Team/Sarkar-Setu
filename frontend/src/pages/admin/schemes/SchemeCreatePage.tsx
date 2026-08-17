import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import SchemeForm from '../../../components/admin/SchemeForm';
import adminService from '../../../services/adminService';

export default function SchemeCreatePage() {
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: adminService.createScheme,
    onSuccess: (data) => navigate(`/admin/schemes/${data._id}/rules`),
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="max-w-2xl p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Add New Scheme</h1>
          <SchemeForm onSave={mutation.mutate} isSaving={mutation.isPending} />
        </main>
      </div>
    </div>
  );
}