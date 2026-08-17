import { useState } from 'react';
import { motion } from 'framer-motion';
import AdminSidebar from '../../../components/admin/AdminSidebar';
import AdminTopbar from '../../../components/admin/AdminTopbar';
import { useMutation } from '@tanstack/react-query';
import api from '../../../services/api';

export default function NotificationBroadcastPage() {
  const [form, setForm] = useState({ title: '', message: '', targetAudience: 'all' });

  const mutation = useMutation({
    mutationFn: () => api.post('/notifications/broadcast', form),
  });

  return (
    <div>
      <AdminSidebar />
      <div className="ml-[240px]">
        <AdminTopbar />
        <main className="max-w-lg p-6">
          <h1 className="mb-6 text-2xl font-bold text-[var(--color-text)]">Send Notification</h1>
          <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }} className="space-y-4 rounded-2xl border border-[var(--color-border)] bg-white p-6 card-shadow">
            <input required placeholder="Title" onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm" />
            <textarea required placeholder="Message" rows={4} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm" />
            <select onChange={(e) => setForm({ ...form, targetAudience: e.target.value })} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm">
              <option value="all">All Citizens</option>
              <option value="state">By State</option>
            </select>
            <motion.button whileTap={{ scale: 0.98 }} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white">
              Send Notification
            </motion.button>
          </form>
        </main>
      </div>
    </div>
  );
}