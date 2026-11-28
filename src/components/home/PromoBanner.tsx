// src/components/home/PromoBanner.tsx
import Link from 'next/link';
import { ArrowRight, Leaf } from 'lucide-react';

export default function PromoBanner() {
  return (
    <section className="py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-glass-xl"
          style={{ background: 'linear-gradient(135deg, #1a3a1a 0%, #24502a 50%, #1a3a1a 100%)', border: '1px solid rgba(74,160,74,0.2)' }}>
          <div className="absolute inset-0">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-72 h-72 bg-g-300/5 rounded-full blur-3xl" />
          </div>
          <div className="relative max-w-4xl mx-auto px-8 py-14 text-center">
            <div className="inline-flex items-center gap-2 glass-badge mb-4">
              <Leaf className="w-3.5 h-3.5" /> Limited Time Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
              Ayurveda for a Better You 🌟
            </h2>
            <p className="text-g-50/70 text-lg mb-2">Natural. Safe. Effective.</p>
            <p className="text-g-50/50 text-sm mb-8">
              Use code <span className="text-accent-glow font-bold">VEDA10</span> for 10% off your first order
            </p>
            <Link href="/products" className="btn-accent inline-flex items-center gap-2 text-base">
              Shop Now <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
