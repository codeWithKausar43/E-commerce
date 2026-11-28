'use client';
import { useState } from 'react';
import { Plus, Trash2, Ticket, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function CouponManager({ initialCoupons }: { initialCoupons: any[] }) {
  const [coupons, setCoupons] = useState(initialCoupons);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    code: '',
    description: '',
    type: 'PERCENTAGE',
    value: '',
    minOrder: '',
    maxDiscount: '',
    usageLimit: '',
  });

  const refresh = async () => {
    const res = await fetch('/api/coupons');
    const data = await res.json();
    setCoupons(data.coupons || []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        toast.success('Coupon created!');
        setShowModal(false);
        setForm({ code: '', description: '', type: 'PERCENTAGE', value: '', minOrder: '', maxDiscount: '', usageLimit: '' });
        await refresh();
      } else {
        const d = await res.json();
        toast.error(d.error || 'Failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete coupon?')) return;
    const res = await fetch(`/api/coupons/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Coupon deleted');
      await refresh();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Coupon & Discounts</h1>
          <p className="text-g-50/60 text-sm mt-1">Manage promotional discount codes</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn-accent flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Create Coupon
        </button>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="glass-card-dark w-full max-w-md p-6 animate-slide-up">
            <h2 className="text-lg font-semibold text-white mb-4">Create New Coupon</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-xs text-g-50/60 mb-1 block">Coupon Code *</label>
                <input
                  required
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. VEDA20"
                  className="glass-input w-full px-4 py-2.5 text-sm uppercase"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-g-50/60 mb-1 block">Type</label>
                  <select
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    className="glass-input w-full px-3 py-2.5 text-sm"
                  >
                    <option value="PERCENTAGE" className="bg-g-800">Percentage (%)</option>
                    <option value="FIXED" className="bg-g-800">Fixed (₹)</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-g-50/60 mb-1 block">Discount Value *</label>
                  <input
                    required
                    type="number"
                    value={form.value}
                    onChange={(e) => setForm({ ...form, value: e.target.value })}
                    placeholder={form.type === 'PERCENTAGE' ? '10' : '100'}
                    className="glass-input w-full px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-g-50/60 mb-1 block">Min Order (₹)</label>
                  <input
                    type="number"
                    value={form.minOrder}
                    onChange={(e) => setForm({ ...form, minOrder: e.target.value })}
                    placeholder="500"
                    className="glass-input w-full px-4 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-g-50/60 mb-1 block">Max Discount (₹)</label>
                  <input
                    type="number"
                    value={form.maxDiscount}
                    onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                    placeholder="200"
                    className="glass-input w-full px-4 py-2.5 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1 block">Description</label>
                <input
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="e.g. 10% off for all orders"
                  className="glass-input w-full px-4 py-2.5 text-sm"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="btn-accent flex-1">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Create'}
                </button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-glass flex-1">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="glass-card overflow-hidden">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/[0.06]">
              {['Code', 'Discount', 'Min Order', 'Used', 'Status', 'Action'].map((h) => (
                <th key={h} className="text-left text-xs font-semibold text-g-50/50 uppercase px-4 py-3">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.04]">
            {coupons.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center py-10 text-g-50/50 text-sm">
                  No coupons found
                </td>
              </tr>
            ) : (
              coupons.map((c) => (
                <tr key={c.id} className="hover:bg-white/[0.02]">
                  <td className="px-4 py-3">
                    <span className="font-mono font-bold text-accent-glow text-sm">{c.code}</span>
                    {c.description && <p className="text-xs text-g-50/50">{c.description}</p>}
                  </td>
                  <td className="px-4 py-3 text-sm text-white font-medium">
                    {c.type === 'PERCENTAGE' ? `${c.value}%` : `₹${c.value}`}
                  </td>
                  <td className="px-4 py-3 text-xs text-g-50/70">{c.minOrder ? `₹${c.minOrder}` : 'No min'}</td>
                  <td className="px-4 py-3 text-xs text-g-50/70">{c.usedCount} times</td>
                  <td className="px-4 py-3">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400">
                      Active
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => handleDelete(c.id)} className="icon-btn text-red-400 hover:text-red-300">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
