import { Mail, Phone, MapPin, Send } from 'lucide-react';

export const metadata = { title: 'Contact Us' };

export default function ContactPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 animate-fade-in space-y-12">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 glass-badge">📞 Get in Touch</div>
        <h1 className="section-title text-3xl md:text-5xl">Contact Us</h1>
        <p className="text-g-50/70 text-sm max-w-xl mx-auto">
          Have questions about our Ayurvedic remedies or need wellness guidance? Our experts are here to assist you.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Contact Information */}
        <div className="glass-card p-8 space-y-6">
          <h2 className="text-lg font-bold text-white">Contact Information</h2>
          <div className="space-y-4 text-sm text-g-50/80">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-accent-glow flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Headquarters</p>
                <p className="text-xs text-g-50/60 mt-0.5">Dhaka, Bangladesh</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-accent-glow flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Phone & WhatsApp</p>
                <p className="text-xs text-g-50/60 mt-0.5">+880 1700-000000 (9 AM – 9 PM)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-accent-glow flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white">Email</p>
                <p className="text-xs text-g-50/60 mt-0.5">support@vedawellness.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="glass-card p-8">
          <form className="space-y-4">
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Full Name</label>
              <input placeholder="Your Name" className="glass-input w-full px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Email</label>
              <input type="email" placeholder="you@example.com" className="glass-input w-full px-4 py-2.5 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1 block">Message</label>
              <textarea rows={4} placeholder="How can we help?" className="glass-input w-full px-4 py-2.5 text-sm resize-none" />
            </div>
            <button type="button" className="btn-accent w-full py-3 flex items-center justify-center gap-2 text-sm">
              <Send className="w-4 h-4" /> Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
