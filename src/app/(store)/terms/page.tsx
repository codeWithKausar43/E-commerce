export const metadata = { title: 'Terms & Conditions' };

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="glass-card p-8 md:p-12 space-y-6">
        <h1 className="section-title text-2xl md:text-4xl">Terms & Conditions</h1>
        <p className="text-xs text-g-50/50">Effective date: November 2026</p>

        <div className="space-y-4 text-sm text-g-50/80 leading-relaxed">
          <p>
            Welcome to Veda Wellness. By accessing or using our website, placing orders, or using our services, you agree to be bound by the following terms.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">1. Orders & Pricing</h2>
          <p>
            All products are subject to stock availability. Prices listed in BDT/₹ are subject to change without prior notice, though confirmed orders will always be honored at the checkout price.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">2. Health Disclaimer</h2>
          <p>
            Ayurvedic dietary supplements are intended to support overall health and vitality. They are not intended to diagnose, treat, cure, or prevent any medical condition. Please consult a qualified Ayurvedic doctor or physician before beginning any new supplement regimen.
          </p>
        </div>
      </div>
    </div>
  );
}
