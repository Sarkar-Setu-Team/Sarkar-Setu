import { useQuery } from '@tanstack/react-query';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import AuditLogTable from '../../../components/admin/AuditLogTable';
import adminService from '../../../services/adminService';
import Loader from '../../../components/common/Loader';

export default function AuditLogPage() {
  const { data: logs, isLoading } = useQuery({
    queryKey: ['audit-logs'],
    queryFn: adminService.getAuditLogs,
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Audit Logs</h1>
          {isLoading ? <Loader /> : <AuditLogTable logs={logs || []} />}
        </main>
      </div>
    </div>
  );
}