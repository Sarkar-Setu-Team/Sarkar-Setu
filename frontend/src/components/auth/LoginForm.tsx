import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Eye, EyeOff } from 'lucide-react';
import authService from '../../services/authService';
import { useAuth } from '../../hooks/useAuth';

export default function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { setAuth } = useAuth();

  const mutation = useMutation({
    mutationFn: () => authService.login(email, password),
    onSuccess: (data) => {
      setAuth(data.user, data.accessToken);
      navigate('/dashboard');
    },
  });

  return (
    <form onSubmit={(e) => { e.preventDefault(); mutation.mutate(); }} className="space-y-4">
      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Email</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="you@example.com" />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-medium text-[var(--color-text)]">Password</label>
        <div className="relative">
          <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} required className="w-full rounded-lg border border-[var(--color-border)] px-4 py-2.5 pr-10 text-sm outline-none focus:border-[var(--color-primary)]" placeholder="••••••••" />
          <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>
      </div>

      <div className="flex justify-end">
        <Link to="/forgot-password" className="text-xs font-medium text-[var(--color-primary)]">Forgot password?</Link>
      </div>

      {mutation.isError && <p className="text-xs text-[var(--color-danger)]">Invalid email or password.</p>}

      <motion.button type="submit" whileTap={{ scale: 0.98 }} disabled={mutation.isPending} className="w-full rounded-lg gradient-primary py-2.5 text-sm font-medium text-white disabled:opacity-60">
        {mutation.isPending ? 'Logging in...' : 'Log In'}
      </motion.button>

      <p className="text-center text-sm text-[var(--color-text-muted)]">
        Don't have an account? <Link to="/signup" className="font-medium text-[var(--color-primary)]">Sign up</Link>
      </p>
    </form>
  );
}