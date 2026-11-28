// src/components/home/TestimonialsSection.tsx
const testimonials = [
  { name: 'Priya Sharma', rating: 5, text: 'Ashwagandha capsules changed my life! Stress levels dropped significantly after just 3 weeks. Highly recommend Veda Wellness!', product: 'Ashwagandha Capsules', avatar: 'P' },
  { name: 'Rahul Mehta', rating: 5, text: 'The Neem Tulsi face wash is incredible. My acne cleared up within a month. Best investment for my skin!', product: 'Neem Tulsi Face Wash', avatar: 'R' },
  { name: 'Anjali Roy', rating: 5, text: 'Quality is unmatched. Triphala Churna has improved my digestion tremendously. Will keep ordering!', product: 'Triphala Churna', avatar: 'A' },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 glass-badge mb-4">⭐ Reviews</div>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-subtitle">Real experiences from real people</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div key={t.name} className="glass-card glass-hover p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center font-bold text-white text-base">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{t.name}</p>
                  <p className="text-xs text-g-50/50">{t.product}</p>
                </div>
                <div className="ml-auto text-yellow-400 text-sm">{'★'.repeat(t.rating)}</div>
              </div>
              <p className="text-g-50/70 text-sm leading-relaxed italic">"{t.text}"</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
