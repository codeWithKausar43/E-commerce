// src/components/home/CategoryGrid.tsx
'use client';
import Link from 'next/link';

interface Category {
  id: string; name: string; slug: string; image?: string | null;
  _count?: { products: number };
}

const EMOJI_MAP: Record<string, string> = {
  supplements: '🫙', 'skin-care': '✨', 'hair-care': '💆',
  immunity: '🛡️', wellness: '🧘', 'digestive-health': '🌿',
};

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories.length) return null;
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 glass-badge mb-4">🌿 Categories</div>
          <h2 className="section-title">Shop by Category</h2>
          <p className="section-subtitle">Explore our complete range of Ayurvedic products</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <Link key={cat.id} href={`/products?category=${cat.slug}`}>
              <div className="glass-card glass-hover text-center p-5 cursor-pointer">
                <div className="w-14 h-14 glass-card-sm rounded-2xl flex items-center justify-center mx-auto mb-3 text-3xl">
                  {EMOJI_MAP[cat.slug] ?? '🌱'}
                </div>
                <h3 className="font-medium text-white text-sm leading-tight">{cat.name}</h3>
                {cat._count && (
                  <p className="text-g-50/50 text-xs mt-1">{cat._count.products} items</p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
