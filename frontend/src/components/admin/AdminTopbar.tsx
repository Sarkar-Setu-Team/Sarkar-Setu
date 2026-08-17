import { LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import Breadcrumbs from './Breadcrumbs';

export default function AdminTopbar() {
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-white px-6">
      <Breadcrumbs />
      <div className="flex items-center gap-4">
        <span className="text-sm text-[var(--color-text-muted)]">{user?.fullName || 'Admin'}</span>
        <button onClick={logout} className="text-[var(--color-text-muted)] hover:text-[var(--color-danger)]">
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}