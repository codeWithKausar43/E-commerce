// src/components/home/WhyChooseUs.tsx
import { Leaf, Shield, Truck, RefreshCw, Award, HeartHandshake } from 'lucide-react';

const features = [
  { icon: Leaf, title: '100% Natural', desc: 'Pure plant-based ingredients with no harmful chemicals or additives.', color: 'text-green-400' },
  { icon: Shield, title: 'Lab Certified', desc: 'Every batch is third-party tested for purity, potency, and safety.', color: 'text-blue-400' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Same-day dispatch in Dhaka. Pan-Bangladesh delivery in 3-5 days.', color: 'text-purple-400' },
  { icon: RefreshCw, title: 'Easy Returns', desc: '15-day hassle-free return policy. Your satisfaction guaranteed.', color: 'text-yellow-400' },
  { icon: Award, title: 'Premium Quality', desc: 'GMP certified facility with international quality standards.', color: 'text-orange-400' },
  { icon: HeartHandshake, title: 'Expert Support', desc: '24/7 customer support with Ayurvedic wellness consultation.', color: 'text-pink-400' },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass-badge mb-4">💚 Our Promise</div>
          <h2 className="section-title">Why Choose Veda Wellness?</h2>
          <p className="section-subtitle">We are committed to your health, happiness, and trust</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f) => (
            <div key={f.title} className="glass-card glass-hover p-6">
              <div className="w-12 h-12 glass-card-sm rounded-xl flex items-center justify-center mb-4">
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="font-semibold text-white mb-2 text-base">{f.title}</h3>
              <p className="text-g-50/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
