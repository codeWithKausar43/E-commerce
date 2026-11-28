export const metadata = { title: 'Return & Refund Policy' };

export default function ReturnPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="glass-card p-8 md:p-12 space-y-6">
        <h1 className="section-title text-2xl md:text-4xl">Return & Refund Policy</h1>
        <p className="text-xs text-g-50/50">15-Day Satisfaction Guarantee</p>

        <div className="space-y-4 text-sm text-g-50/80 leading-relaxed">
          <p>
            Your health, well-being, and satisfaction are our top priorities. If you are not completely satisfied with your order, we are here to assist.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">1. 15-Day Return Window</h2>
          <p>
            You can request a return or replacement within 15 days of receiving your package if the product arrived damaged, broken, defective, or incorrect.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">2. Refund Processing</h2>
          <p>
            Approved refunds will be processed via your original payment method (bKash/Nagad/Bank Transfer) within 3-5 business days after inspection of returned goods.
          </p>
        </div>
      </div>
    </div>
  );
}
