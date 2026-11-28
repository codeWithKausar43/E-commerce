'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';

export default function DeliveryManager({ initialCharges }: { initialCharges: any[] }) {
  const [inside, setInside] = useState({
    charge: initialCharges.find((c) => c.area === 'inside_dhaka')?.charge || 60,
    freeAbove: initialCharges.find((c) => c.area === 'inside_dhaka')?.freeAbove || 1000,
  });

  const [outside, setOutside] = useState({
    charge: initialCharges.find((c) => c.area === 'outside_dhaka')?.charge || 120,
    freeAbove: initialCharges.find((c) => c.area === 'outside_dhaka')?.freeAbove || 1500,
  });

  const [loading, setLoading] = useState(false);

  const saveZone = async (area: string, data: any) => {
    setLoading(true);
    try {
      const res = await fetch('/api/delivery', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ area, charge: data.charge, freeAbove: data.freeAbove }),
      });
      if (res.ok) toast.success(`Saved delivery rates for ${area.replace('_', ' ')}!`);
      else toast.error('Failed to save');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Delivery Charges</h1>
        <p className="text-g-50/60 text-sm mt-1">Configure shipping rates and free delivery thresholds</p>
      </div>

      <div className="space-y-4">
        {/* Inside Dhaka */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Inside Dhaka</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Delivery Fee (₹)</label>
              <input
                type="number"
                value={inside.charge}
                onChange={(e) => setInside({ ...inside, charge: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Free Delivery Above (₹)</label>
              <input
                type="number"
                value={inside.freeAbove}
                onChange={(e) => setInside({ ...inside, freeAbove: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
          </div>
          <button
            onClick={() => saveZone('inside_dhaka', inside)}
            disabled={loading}
            className="btn-accent text-xs py-2 px-4"
          >
            Update Inside Dhaka
          </button>
        </div>

        {/* Outside Dhaka */}
        <div className="glass-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Outside Dhaka</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Delivery Fee (₹)</label>
              <input
                type="number"
                value={outside.charge}
                onChange={(e) => setOutside({ ...outside, charge: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Free Delivery Above (₹)</label>
              <input
                type="number"
                value={outside.freeAbove}
                onChange={(e) => setOutside({ ...outside, freeAbove: e.target.value })}
                className="glass-input w-full px-4 py-2.5 text-sm"
              />
            </div>
          </div>
          <button
            onClick={() => saveZone('outside_dhaka', outside)}
            disabled={loading}
            className="btn-accent text-xs py-2 px-4"
          >
            Update Outside Dhaka
          </button>
        </div>
      </div>
    </div>
  );
}
