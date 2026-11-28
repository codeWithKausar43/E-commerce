'use client';
import { useWishlistStore, useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import { Heart, ShoppingCart, Trash2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

export default function WishlistPage() {
  const { items: wishlistIds, toggle } = useWishlistStore();
  const { addItem, openCart } = useCartStore();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/products?limit=50')
      .then((r) => r.json())
      .then((d) => {
        const all = d.products || [];
        setProducts(all.filter((p: any) => wishlistIds.includes(p.id)));
      })
      .finally(() => setLoading(false));
  }, [wishlistIds]);

  if (wishlistIds.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="w-20 h-20 glass-card flex items-center justify-center mx-auto mb-6">
          <Heart className="w-10 h-10 text-g-50/40" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Your Wishlist is Empty</h1>
        <p className="text-g-50/60 text-sm mb-6">Save items you love and visit them anytime.</p>
        <Link href="/products" className="btn-accent inline-flex items-center gap-2">
          Discover Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <h1 className="section-title mb-8">My Wishlist ({products.length})</h1>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="glass-card p-4 flex flex-col justify-between">
            <div>
              <div className="aspect-square rounded-xl bg-g-700 overflow-hidden mb-3">
                <img
                  src={JSON.parse(p.images || '[]')[0] || '/placeholder-product.jpg'}
                  alt={p.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-semibold text-white text-sm truncate">{p.name}</h3>
              <p className="text-accent-glow font-bold text-sm mt-1">{formatPrice(p.price)}</p>
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => {
                  addItem({ id: p.id, productId: p.id, name: p.name, price: p.price, image: JSON.parse(p.images || '[]')[0] || '', stock: p.stock });
                  toast.success('Moved to cart!');
                  openCart();
                }}
                className="btn-accent text-xs flex-1 py-2 flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="w-3.5 h-3.5" /> Add
              </button>
              <button
                onClick={() => {
                  toggle(p.id);
                  toast.success('Removed from wishlist');
                }}
                className="icon-btn text-red-400"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
