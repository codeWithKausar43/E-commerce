// src/components/layout/Footer.tsx
import Link from 'next/link';
import { Leaf, Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] mt-20">
      <div className="bg-g-900/80 backdrop-blur-glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
            {/* Brand */}
            <div className="lg:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center shadow-accent">
                  <Leaf className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-xl text-white">Veda<span className="text-gradient">Wellness</span></span>
              </div>
              <p className="text-g-50/60 text-sm leading-relaxed mb-5">
                Ancient Ayurvedic wisdom combined with modern science. 100% natural, safe, and effective products for your wellness journey.
              </p>
              <div className="flex gap-3">
                {[Facebook, Instagram, Twitter].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 glass-card-sm flex items-center justify-center hover:shadow-accent transition-all">
                    <Icon className="w-4 h-4 text-g-50/70" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold text-white mb-4">Quick Links</h3>
              <ul className="space-y-2.5">
                {[
                  { href: '/products', label: 'All Products' },
                  { href: '/products?featured=true', label: 'Featured' },
                  { href: '/about', label: 'About Us' },
                  { href: '/contact', label: 'Contact' },
                  { href: '/account/orders', label: 'Track Order' },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="text-g-50/60 hover:text-white text-sm transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Policies */}
            <div>
              <h3 className="font-semibold text-white mb-4">Policies</h3>
              <ul className="space-y-2.5">
                {[
                  { href: '/privacy-policy', label: 'Privacy Policy' },
                  { href: '/terms', label: 'Terms & Conditions' },
                  { href: '/return-policy', label: 'Return & Refund' },
                  { href: '/shipping', label: 'Shipping Policy' },
                ].map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="text-g-50/60 hover:text-white text-sm transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h3 className="font-semibold text-white mb-4">Contact Us</h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-3 text-sm text-g-50/60">
                  <MapPin className="w-4 h-4 text-accent-glow mt-0.5 flex-shrink-0" />
                  Dhaka, Bangladesh
                </li>
                <li className="flex items-center gap-3 text-sm text-g-50/60">
                  <Phone className="w-4 h-4 text-accent-glow" />
                  <a href="tel:+8801700000000" className="hover:text-white">+880 1700-000000</a>
                </li>
                <li className="flex items-center gap-3 text-sm text-g-50/60">
                  <Mail className="w-4 h-4 text-accent-glow" />
                  <a href="mailto:support@vedawellness.com" className="hover:text-white">support@vedawellness.com</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.05] py-5">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-g-50/40 text-xs">© {new Date().getFullYear()} Veda Wellness. All rights reserved.</p>
            <p className="text-g-50/40 text-xs">Payment: COD | bKash | Nagad | SSLCommerz</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
