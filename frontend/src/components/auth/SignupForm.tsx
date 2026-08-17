import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import authService from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';

export default function SignupForm() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '' });
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  const mutation = useMutation({
    mutationFn: () => authService.signup(form.fullName, form.email, form.password),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken);
      // New signups go through language selection then profile setup before the dashboard
      navigate('/onboarding/language');
    },
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Full Name</label>
        <input value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} required className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="Your full name" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Email</label>
        <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="you@example.com" />
      </div>
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Password</label>
        <input type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="At least 8 characters" />
      </div>

      {mutation.isError && <p className="text-xs text-[var(--color-danger)]">Signup failed. This email may already be registered.</p>}

      <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={mutation.isPending} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {mutation.isPending ? 'Creating account...' : 'Create Account'}
      </motion.button>

      <p className="text-center text-sm text-[var(--color-text-muted)]">
        Already have an account? <Link to="/login" className="font-medium text-[var(--color-primary)]">Log in</Link>
      </p>
    </form>
  );
}