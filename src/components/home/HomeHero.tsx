// src/components/home/HomeHero.tsx
'use client';
import Link from 'next/link';
import { ArrowRight, Leaf, Shield, Star, Zap } from 'lucide-react';

export default function HomeHero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-hero-gradient" />
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/8 rounded-full blur-3xl animate-float" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-g-700/30 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="animate-slide-up">
            <div className="inline-flex items-center gap-2 glass-badge mb-6">
              <Leaf className="w-3.5 h-3.5 text-accent-glow" />
              100% Natural & Ayurvedic
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Discover the{' '}
              <span className="text-gradient">Power of</span>
              <br />
              <span className="text-white">Ayurveda</span>
            </h1>

            <p className="text-g-50/70 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
              Ancient wisdom for modern life. Premium herbal products crafted with nature's finest ingredients for your complete wellness journey.
            </p>

            <div className="flex flex-wrap gap-4 mb-10">
              <Link href="/products" className="btn-accent flex items-center gap-2 text-base">
                Shop Now <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/about" className="btn-glass flex items-center gap-2 text-base">
                Learn More
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Products', value: '50+' },
                { label: 'Happy Customers', value: '10K+' },
                { label: 'Years of Trust', value: '5+' },
              ].map(stat => (
                <div key={stat.label} className="glass-card-sm p-4 text-center">
                  <div className="text-2xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-xs text-g-50/60 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Feature cards */}
          <div className="hidden lg:grid grid-cols-2 gap-4">
            {[
              { icon: Leaf, title: '100% Natural', desc: 'Pure plant extracts, zero chemicals', color: 'text-green-400' },
              { icon: Shield, title: 'Lab Tested', desc: 'Clinically verified for safety & potency', color: 'text-blue-400' },
              { icon: Star, title: 'Premium Quality', desc: 'GMP certified manufacturing facility', color: 'text-yellow-400' },
              { icon: Zap, title: 'Fast Results', desc: 'Scientifically formulated for efficacy', color: 'text-purple-400' },
            ].map((f, i) => (
              <div key={i} className={`glass-card glass-hover p-6 ${i % 2 === 1 ? 'mt-8' : ''}`}>
                <div className="w-12 h-12 glass-card-sm flex items-center justify-center mb-4 rounded-xl">
                  <f.icon className={`w-6 h-6 ${f.color}`} />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-g-50/60 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <div className="w-px h-12 bg-gradient-to-b from-transparent to-accent-glow" />
        <div className="text-xs text-g-50/60">Scroll</div>
      </div>
    </section>
  );
}
