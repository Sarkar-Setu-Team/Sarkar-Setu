import DataTable from './DataTable';
import { formatDate } from '../../lib/utils';

export default function UserTable({ users, onRowClick }: { users: any[]; onRowClick?: (row: any) => void }) {
  const columns = [
    { key: 'fullName', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'profile.state', label: 'State', render: (row: any) => row.profile?.state || '—' },
    { key: 'createdAt', label: 'Joined', render: (row: any) => formatDate(row.createdAt) },
  ];

  return <DataTable columns={columns} data={users} onRowClick={onRowClick} />;
}