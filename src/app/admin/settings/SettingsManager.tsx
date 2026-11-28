'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Loader2 } from 'lucide-react';

export default function SettingsManager({ initialSettings }: { initialSettings: any }) {
  const [form, setForm] = useState({
    site_name: initialSettings.site_name || 'Veda Wellness',
    site_tagline: initialSettings.site_tagline || 'Ancient wisdom for modern life',
    site_email: initialSettings.site_email || 'support@vedawellness.com',
    site_phone: initialSettings.site_phone || '+880 1700-000000',
    site_address: initialSettings.site_address || 'Dhaka, Bangladesh',
    currency: initialSettings.currency || '₹',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) toast.success('Settings updated successfully!');
      else toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Website Settings</h1>
        <p className="text-g-50/60 text-sm mt-1">Configure general store info and branding</p>
      </div>

      <div className="glass-card p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-g-50/60 mb-1 block">Store Name</label>
            <input
              value={form.site_name}
              onChange={(e) => setForm({ ...form, site_name: e.target.value })}
              className="glass-input w-full px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-g-50/60 mb-1 block">Tagline</label>
            <input
              value={form.site_tagline}
              onChange={(e) => setForm({ ...form, site_tagline: e.target.value })}
              className="glass-input w-full px-4 py-2.5 text-sm"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Support Email</label>
              <input
                type="email"
                value={form.site_email}
                onChange={(e) => setForm({ ...form, site_email: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Support Phone</label>
              <input
                value={form.site_phone}
                onChange={(e) => setForm({ ...form, site_phone: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs text-g-50/60 mb-1 block">Store Address</label>
            <input
              value={form.site_address}
              onChange={(e) => setForm({ ...form, site_address: e.target.value })}
              className="glass-input w-full px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs text-g-50/60 mb-1 block">Currency Symbol</label>
            <input
              value={form.currency}
              onChange={(e) => setForm({ ...form, currency: e.target.value })}
              className="glass-input w-full px-4 py-2.5 text-sm"
            />
          </div>

          <button type="submit" disabled={loading} className="btn-accent text-sm py-2.5 px-6 mt-4">
            {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Save Settings'}
          </button>
        </form>
      </div>
    </div>
  );
}
