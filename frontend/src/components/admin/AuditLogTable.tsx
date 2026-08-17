import DataTable from './DataTable';
import { formatDate } from '../../lib/utils';

export default function AuditLogTable({ logs }: { logs: any[] }) {
  const columns = [
    { key: 'adminId.fullName', label: 'Admin', render: (row: any) => row.adminId?.fullName || 'Unknown' },
    { key: 'action', label: 'Action' },
    { key: 'targetType', label: 'Target' },
    { key: 'createdAt', label: 'When', render: (row: any) => formatDate(row.createdAt) },
  ];

  return <DataTable columns={columns} data={logs} />;
}