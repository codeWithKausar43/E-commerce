// src/components/home/FeaturedProducts.tsx
'use client';
import Link from 'next/link';
import ProductCard from '@/components/products/ProductCard';
import { ArrowRight } from 'lucide-react';

interface Props {
  products: any[];
  title?: string;
  subtitle?: string;
  badge?: string;
}

export default function FeaturedProducts({
  products,
  title = 'Featured Products',
  subtitle = 'Handpicked Ayurvedic essentials',
  badge = '⭐ Featured',
}: Props) {
  if (!products.length) return null;
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 glass-badge mb-3">{badge}</div>
            <h2 className="section-title">{title}</h2>
            <p className="section-subtitle">{subtitle}</p>
          </div>
          <Link href="/products" className="btn-glass flex items-center gap-2 text-sm flex-shrink-0">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
