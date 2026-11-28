// src/app/(auth)/login/page.tsx — Glass Login page with Suspense
'use client';
import { useState, Suspense } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Leaf, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') ?? '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await signIn('credentials', {
        email: form.email,
        password: form.password,
        redirect: false,
      });
      if (res?.error) {
        toast.error('Invalid email or password');
      } else {
        toast.success('Welcome back!');
        router.push(callbackUrl);
        router.refresh();
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="glass-card p-8">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm text-g-50/70 font-medium block mb-2">Email address</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            placeholder="you@example.com"
            className="glass-input w-full px-4 py-3.5 text-sm"
          />
        </div>

        <div>
          <div className="flex justify-between mb-2">
            <label className="text-sm text-g-50/70 font-medium">Password</label>
            <Link href="/forgot-password" className="text-xs text-accent-glow hover:underline">
              Forgot password?
            </Link>
          </div>
          <div className="relative">
            <input
              type={showPass ? 'text' : 'password'}
              required
              value={form.password}
              onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
              placeholder="••••••••"
              className="glass-input w-full px-4 py-3.5 text-sm pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPass(!showPass)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-g-50/50 hover:text-white transition-colors"
            >
              {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="btn-accent w-full flex items-center justify-center gap-2 py-3.5 text-base"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Sign In'}
        </button>
      </form>

      <div className="mt-6 pt-5 border-t border-white/[0.06] text-center">
        <p className="text-g-50/60 text-sm">
          Don't have an account?{' '}
          <Link href="/register" className="text-accent-glow hover:underline font-medium">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ background: 'linear-gradient(135deg, #050f05 0%, #0e1f0e 100%)' }}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/6 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center shadow-accent">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">
              Veda<span className="text-gradient">Wellness</span>
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-4">Welcome back</h1>
          <p className="text-g-50/60 text-sm mt-1">Sign in to your account</p>
        </div>

        <Suspense fallback={<div className="glass-card p-8 text-center text-g-50/50">Loading form...</div>}>
          <LoginForm />
        </Suspense>

        <div className="mt-5 glass-card-sm p-4 text-xs text-g-50/60">
          <p className="font-medium text-g-50/80 mb-2">🔑 Demo Credentials</p>
          <p>Admin: admin@vedawellness.com / Admin@1234</p>
          <p>Customer: customer@example.com / Customer@1234</p>
        </div>
      </div>
    </div>
  );
}
