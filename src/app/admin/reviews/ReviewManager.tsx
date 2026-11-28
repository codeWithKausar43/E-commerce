'use client';
import { useState } from 'react';
import { Star, Check, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatDate } from '@/lib/utils';

export default function ReviewManager({ initialReviews }: { initialReviews: any[] }) {
  const [reviews, setReviews] = useState(initialReviews);

  const toggleApproval = async (id: string, isApproved: boolean) => {
    const res = await fetch(`/api/admin/reviews/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isApproved: !isApproved }),
    });
    if (res.ok) {
      toast.success(isApproved ? 'Review hidden' : 'Review approved');
      setReviews((prev) =>
        prev.map((r) => (r.id === id ? { ...r, isApproved: !isApproved } : r))
      );
    }
  };

  const deleteReview = async (id: string) => {
    if (!confirm('Delete review?')) return;
    const res = await fetch(`/api/admin/reviews/${id}`, { method: 'DELETE' });
    if (res.ok) {
      toast.success('Review deleted');
      setReviews((prev) => prev.filter((r) => r.id !== id));
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Review Moderation</h1>
        <p className="text-g-50/60 text-sm mt-1">Approve, moderate, or remove customer reviews</p>
      </div>

      <div className="glass-card divide-y divide-white/[0.04]">
        {reviews.length === 0 ? (
          <div className="text-center py-12 text-g-50/50 text-sm">No reviews yet</div>
        ) : (
          reviews.map((r) => (
            <div key={r.id} className="p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 hover:bg-white/[0.02]">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-sm">{r.product.name}</span>
                  <div className="flex text-yellow-400 text-xs">
                    {'★'.repeat(r.rating)}
                  </div>
                </div>
                {r.title && <p className="text-xs font-semibold text-g-50/80">{r.title}</p>}
                <p className="text-xs text-g-50/60 italic">"{r.body}"</p>
                <p className="text-[10px] text-g-50/40">
                  By {r.user.name} ({r.user.email}) • {formatDate(r.createdAt)}
                </p>
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => toggleApproval(r.id, r.isApproved)}
                  className={`btn-glass text-xs py-1.5 px-3 flex items-center gap-1 ${
                    r.isApproved ? 'border-green-500/40 text-green-300' : 'text-yellow-300'
                  }`}
                >
                  <Check className="w-3.5 h-3.5" />
                  {r.isApproved ? 'Approved' : 'Approve'}
                </button>
                <button onClick={() => deleteReview(r.id)} className="icon-btn text-red-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
