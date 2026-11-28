import { Leaf, Shield, Heart, Sparkles } from 'lucide-react';

export const metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in space-y-12">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 glass-badge">🌿 Our Story</div>
        <h1 className="section-title text-3xl md:text-5xl">About Veda Wellness</h1>
        <p className="text-g-50/70 text-base max-w-2xl mx-auto">
          Bridging ancient Vedic tradition with rigorous modern scientific validation to deliver authentic, natural healing.
        </p>
      </div>

      <div className="glass-card p-8 space-y-6">
        <h2 className="text-xl font-bold text-white">Our Mission</h2>
        <p className="text-g-50/80 leading-relaxed text-sm">
          At Veda Wellness, our mission is simple: to make the transformative power of authentic Ayurveda accessible, safe, and effective for contemporary lives. We believe that true wellness stems from balance, pure botanicals, and conscious lifestyle choices.
        </p>
        <p className="text-g-50/80 leading-relaxed text-sm">
          Every formulation is prepared under GMP-certified standards, using ethically harvested wildcrafted herbs with standardized active withanolides, curcuminoids, and plant bioactives to guarantee therapeutic potency.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6">
        {[
          { icon: Leaf, title: '100% Herbal & Vegan', desc: 'No synthetic binders, heavy metals, artificial colors, or animal derivatives.' },
          { icon: Shield, title: 'Third-Party Verified', desc: 'Every single batch undergoes testing for purity, microbial safety, and potency.' },
          { icon: Sparkles, title: 'Authentic Formulations', desc: 'Inspired directly by Charaka and Sushruta Samhita with modern precision.' },
          { icon: Heart, title: 'Mindful Sustainability', desc: 'Eco-conscious packaging, fair-trade farming partnerships, and cruelty-free practices.' },
        ].map((f) => (
          <div key={f.title} className="glass-card p-6">
            <f.icon className="w-8 h-8 text-accent-glow mb-3" />
            <h3 className="font-semibold text-white mb-1.5">{f.title}</h3>
            <p className="text-g-50/60 text-xs leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
