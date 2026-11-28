export const metadata = { title: 'Privacy Policy' };

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in">
      <div className="glass-card p-8 md:p-12 space-y-6">
        <h1 className="section-title text-2xl md:text-4xl">Privacy Policy</h1>
        <p className="text-xs text-g-50/50">Last updated: November 2026</p>

        <div className="space-y-4 text-sm text-g-50/80 leading-relaxed">
          <p>
            At Veda Wellness, we are committed to safeguarding your personal data and privacy. This privacy policy explains what data we collect, how we store and protect it, and your rights as a customer.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">1. Information We Collect</h2>
          <p>
            When you purchase from Veda Wellness or register an account, we collect personal information such as your name, delivery address, email, phone number, and order details.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">2. How We Use Your Data</h2>
          <p>
            We use your data solely for order fulfillment, customer support, shipping notifications, and improving our remedies and services. We never sell your personal information to third parties.
          </p>
          <h2 className="text-base font-semibold text-white pt-2">3. Security</h2>
          <p>
            All sensitive information and passwords are encrypted using high-grade hashing algorithms (bcrypt/Argon2) and stored securely.
          </p>
        </div>
      </div>
    </div>
  );
}
