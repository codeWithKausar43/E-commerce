'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { getStatusColor } from '@/lib/utils';
import { cn } from '@/lib/utils';

export default function OrderStatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleChange = async (newStatus: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setStatus(newStatus);
        toast.success(`Order status updated to ${newStatus}`);
      } else {
        toast.error('Failed to update status');
      }
    } catch {
      toast.error('An error occurred');
    } finally {
      setLoading(false);
    }
  };

  return (
    <select
      value={status}
      disabled={loading}
      onChange={(e) => handleChange(e.target.value)}
      className={cn(
        'text-xs font-semibold px-2.5 py-1 rounded-full border bg-opacity-20 cursor-pointer outline-none transition-all',
        getStatusColor(status)
      )}
    >
      <option value="PENDING" className="bg-g-900 text-yellow-300">PENDING</option>
      <option value="CONFIRMED" className="bg-g-900 text-blue-300">CONFIRMED</option>
      <option value="PROCESSING" className="bg-g-900 text-blue-300">PROCESSING</option>
      <option value="SHIPPED" className="bg-g-900 text-purple-300">SHIPPED</option>
      <option value="DELIVERED" className="bg-g-900 text-green-300">DELIVERED</option>
      <option value="CANCELLED" className="bg-g-900 text-red-300">CANCELLED</option>
      <option value="RETURNED" className="bg-g-900 text-red-300">RETURNED</option>
    </select>
  );
}
