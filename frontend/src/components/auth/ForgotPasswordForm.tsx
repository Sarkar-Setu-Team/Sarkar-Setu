import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle } from 'lucide-react';
import authService from '../../services/authService';

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const mutation = useMutation({ mutationFn: () => authService.forgotPassword(email) });

  if (mutation.isSuccess) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
        <CheckCircle size={40} className="mx-auto mb-3 text-[var(--color-success)]" />
        <p className="text-sm text-[var(--color-text)]">
          If an account exists for <strong>{email}</strong>, a reset link has been sent.
        </p>
        <Link to="/login" className="mt-4 inline-block text-sm font-medium text-[var(--color-primary)]">Back to login</Link>
      </motion.div>
    );
  }

  return (
    <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="you@example.com" />
      </div>
      <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={mutation.isPending} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {mutation.isPending ? 'Sending...' : 'Send Reset Link'}
      </motion.button>
      <Link to="/login" className="block text-center text-sm text-[var(--color-primary)]">Back to login</Link>
    </form>
  );
}