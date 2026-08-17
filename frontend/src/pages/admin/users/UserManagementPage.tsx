import { useState } from 'react';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import UserTable from '../../../components/admin/UserTable';
import SearchBar from '../../../components/common/SearchBar';
import { useQuery } from '@tanstack/react-query';
import adminService from '../../../services/adminService';
import Loader from '../../../components/common/Loader';

export default function UserManagementPage() {
  const [search, setSearch] = useState('');
  const { data: users, isLoading } = useQuery({
    queryKey: ['admin-users'],
    queryFn: adminService.listAllUsers,
  });

  const filtered = users?.filter((u: any) => u.fullName.toLowerCase().includes(search.toLowerCase())) || [];

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-[var(--color-text)]">Citizens</h1>
            <SearchBar value={search} onChange={setSearch} placeholder="Search citizens..." />
          </div>
          {isLoading ? <Loader /> : <UserTable users={filtered} />}
        </main>
      </div>
    </div>
  );
}