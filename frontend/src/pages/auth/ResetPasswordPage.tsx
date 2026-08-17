import { useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import AuthLayout from '../../components/auth/AuthLayout';
import api from '../../services/api';

export default function ResetPasswordPage() {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get('token');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    try {
      await api.post('/auth/reset-password', { token, newPassword: password });
      setStatus('success');
      setTimeout(() => navigate('/login'), 2000);
    } catch {
      setStatus('error');
    }
  };

  return (
    <AuthLayout title="Set a new password" subtitle="Choose a strong password for your account">
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          minLength={8}
          placeholder="New password"
          className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]"
        />
        {status === 'success' && <p className="text-xs text-[var(--color-success)]">Password reset! Redirecting to login...</p>}
        {status === 'error' && <p className="text-xs text-[var(--color-danger)]">Reset link invalid or expired.</p>}
        <motion.button
          type="submit"
          whileTap={{ scale: 0.98 }}
          disabled={status === 'loading'}
          className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60"
        >
          {status === 'loading' ? 'Resetting...' : 'Reset Password'}
        </motion.button>
      </form>
    </AuthLayout>
  );
}