// src/app/(auth)/register/page.tsx
'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Leaf, Eye, EyeOff, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { signIn } from 'next-auth/react';

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password !== form.confirm) { toast.error('Passwords do not match'); return; }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: form.name, email: form.email, phone: form.phone, password: form.password }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error ?? 'Registration failed'); return; }

      toast.success('Account created! Signing you in...');
      await signIn('credentials', { email: form.email, password: form.password, redirect: false });
      router.push('/');
      router.refresh();
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-20"
      style={{ background: 'linear-gradient(135deg, #050f05 0%, #0e1f0e 100%)' }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-accent/8 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center shadow-accent">
              <Leaf className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white">Veda<span className="text-gradient">Wellness</span></span>
          </div>
          <h1 className="text-2xl font-bold text-white mt-4">Create account</h1>
          <p className="text-g-50/60 text-sm mt-1">Join thousands on their wellness journey</p>
        </div>

        <div className="glass-card p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-sm text-g-50/70 font-medium block mb-2">Full Name</label>
              <input type="text" required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                placeholder="Your name" className="glass-input w-full px-4 py-3.5 text-sm" />
            </div>
            <div>
              <label className="text-sm text-g-50/70 font-medium block mb-2">Email address</label>
              <input type="email" required value={form.email} onChange={e => setForm(f => ({...f, email: e.target.value}))}
                placeholder="you@example.com" className="glass-input w-full px-4 py-3.5 text-sm" />
            </div>
            <div>
              <label className="text-sm text-g-50/70 font-medium block mb-2">Phone (optional)</label>
              <input type="tel" value={form.phone} onChange={e => setForm(f => ({...f, phone: e.target.value}))}
                placeholder="+880 1700-000000" className="glass-input w-full px-4 py-3.5 text-sm" />
            </div>
            <div>
              <label className="text-sm text-g-50/70 font-medium block mb-2">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} required value={form.password}
                  onChange={e => setForm(f => ({...f, password: e.target.value}))}
                  placeholder="Min. 8 characters" className="glass-input w-full px-4 py-3.5 text-sm pr-11" />
                <button type="button" onClick={() => setShowPass(!showPass)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-g-50/50 hover:text-white">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-sm text-g-50/70 font-medium block mb-2">Confirm Password</label>
              <input type="password" required value={form.confirm} onChange={e => setForm(f => ({...f, confirm: e.target.value}))}
                placeholder="Repeat password" className="glass-input w-full px-4 py-3.5 text-sm" />
            </div>
            <button type="submit" disabled={loading}
              className="btn-accent w-full flex items-center justify-center gap-2 py-3.5 text-base mt-2">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/[0.06] text-center">
            <p className="text-g-50/60 text-sm">
              Already have an account?{' '}
              <Link href="/login" className="text-accent-glow hover:underline font-medium">Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
