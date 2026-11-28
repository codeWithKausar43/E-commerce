'use client';
import { Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

export default function ProductActions({ productId, slug }: { productId: string; slug: string }) {
  const router = useRouter();

  const handleDelete = async () => {
    if (!confirm('Deactivate this product?')) return;
    const res = await fetch(`/api/products/${slug}`, { method: 'DELETE' });
    if (res.ok) { toast.success('Product deactivated'); router.refresh(); }
    else toast.error('Failed');
  };

  return (
    <button onClick={handleDelete} className="icon-btn text-red-400 opacity-0 group-hover:opacity-100 transition-opacity">
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
