// src/app/(store)/checkout/page.tsx — Full Glass Checkout
'use client';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cart';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { formatPrice } from '@/lib/utils';
import { MapPin, CreditCard, Tag, Loader2, CheckCircle, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';

export default function CheckoutPage() {
  const { data: session } = useSession();
  const { items, total, clearCart } = useCartStore();
  const router = useRouter();
  const cartTotal = total();

  const [step, setStep] = useState<'address' | 'payment' | 'success'>('address');
  const [loading, setLoading] = useState(false);
  const [couponCode, setCouponCode] = useState('');
  const [couponData, setCouponData] = useState<any>(null);
  const [couponLoading, setCouponLoading] = useState(false);
  const [deliveryArea, setDeliveryArea] = useState('inside_dhaka');
  const [deliveryCharge, setDeliveryCharge] = useState(60);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [orderId, setOrderId] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const [address, setAddress] = useState({
    fullName: session?.user?.name ?? '',
    phone: '', address: '', area: '',
    city: 'Dhaka', district: '', postalCode: '',
  });

  useEffect(() => {
    if (!session) router.push('/login?callbackUrl=/checkout');
    if (items.length === 0 && step !== 'success') router.push('/products');
  }, [session, items]);

  useEffect(() => {
    setDeliveryCharge(deliveryArea === 'inside_dhaka' ? 60 : 120);
  }, [deliveryArea]);

  const discount = couponData?.discount ?? 0;
  const finalTotal = cartTotal - discount + (cartTotal >= (deliveryArea === 'inside_dhaka' ? 1000 : 1500) ? 0 : deliveryCharge);

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    setCouponLoading(true);
    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: couponCode, subtotal: cartTotal }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error); return; }
      setCouponData(data.coupon);
      toast.success(`Coupon applied! Saved ₹${data.coupon.discount}`);
    } finally { setCouponLoading(false); }
  };

  const placeOrder = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          paymentMethod, couponCode: couponData?.code,
          note: '', deliveryArea,
          shippingAddress: address,
        }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error ?? 'Order failed'); return; }
      clearCart();
      setOrderId(data.order.id);
      setOrderNumber(data.order.orderNumber);
      setStep('success');
    } finally { setLoading(false); }
  };

  if (step === 'success') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="glass-card p-10 animate-slide-up">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Order Placed Successfully! 🎉</h1>
          <p className="text-g-50/70 mb-1">Your order number is</p>
          <p className="text-2xl font-bold text-gradient mb-6">{orderNumber}</p>
          <p className="text-g-50/60 text-sm mb-8">
            We'll send you a confirmation shortly. Your Ayurvedic products are on their way!
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href={`/account/orders/${orderId}`} className="btn-accent">Track Order</Link>
            <Link href="/products" className="btn-glass">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/cart" className="icon-btn"><ArrowLeft className="w-5 h-5" /></Link>
        <h1 className="section-title">Checkout</h1>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left: form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Address */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <MapPin className="w-5 h-5 text-accent-glow" />
              <h2 className="font-semibold text-white text-lg">Delivery Address</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { key: 'fullName', label: 'Full Name', placeholder: 'Your name', span: 1 },
                { key: 'phone', label: 'Phone', placeholder: '+880 1700-000000', span: 1 },
                { key: 'address', label: 'Street Address', placeholder: 'House/Road/Area', span: 2 },
                { key: 'area', label: 'Area/Thana', placeholder: 'Gulshan, Dhanmondi...', span: 1 },
                { key: 'city', label: 'City', placeholder: 'Dhaka', span: 1 },
                { key: 'district', label: 'District', placeholder: 'Dhaka', span: 1 },
                { key: 'postalCode', label: 'Postal Code', placeholder: '1212', span: 1 },
              ].map(f => (
                <div key={f.key} className={f.span === 2 ? 'sm:col-span-2' : ''}>
                  <label className="text-xs text-g-50/60 font-medium mb-1.5 block">{f.label}</label>
                  <input
                    value={(address as any)[f.key]} placeholder={f.placeholder} required={f.key !== 'postalCode' && f.key !== 'area' && f.key !== 'district'}
                    onChange={e => setAddress(a => ({...a, [f.key]: e.target.value}))}
                    className="glass-input w-full px-4 py-3 text-sm"
                  />
                </div>
              ))}
            </div>

            {/* Delivery area */}
            <div className="mt-4">
              <label className="text-xs text-g-50/60 font-medium mb-2 block">Delivery Zone</label>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { val: 'inside_dhaka', label: 'Inside Dhaka', price: 'Free above ₹1000, else ₹60' },
                  { val: 'outside_dhaka', label: 'Outside Dhaka', price: 'Free above ₹1500, else ₹120' },
                ].map(o => (
                  <label key={o.val} className={`glass-card-sm p-4 cursor-pointer border-2 transition-all ${deliveryArea === o.val ? 'border-accent-glow' : 'border-transparent'}`}>
                    <input type="radio" name="deliveryArea" value={o.val} checked={deliveryArea === o.val}
                      onChange={() => setDeliveryArea(o.val)} className="sr-only" />
                    <p className="font-medium text-white text-sm">{o.label}</p>
                    <p className="text-xs text-g-50/50 mt-1">{o.price}</p>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Payment */}
          <div className="glass-card p-6">
            <div className="flex items-center gap-2 mb-5">
              <CreditCard className="w-5 h-5 text-accent-glow" />
              <h2 className="font-semibold text-white text-lg">Payment Method</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { val: 'COD', label: 'Cash on Delivery', icon: '💵', available: true },
                { val: 'BKASH', label: 'bKash', icon: '📱', available: false },
                { val: 'NAGAD', label: 'Nagad', icon: '📲', available: false },
                { val: 'SSLCOMMERZ', label: 'Card/Bank', icon: '💳', available: false },
              ].map(p => (
                <label key={p.val}
                  className={`glass-card-sm p-4 cursor-pointer border-2 transition-all text-center relative ${paymentMethod === p.val ? 'border-accent-glow' : 'border-transparent'} ${!p.available ? 'opacity-50' : ''}`}>
                  <input type="radio" name="payment" value={p.val} checked={paymentMethod === p.val}
                    onChange={() => p.available && setPaymentMethod(p.val)} className="sr-only" disabled={!p.available} />
                  <div className="text-2xl mb-2">{p.icon}</div>
                  <p className="text-xs text-white font-medium">{p.label}</p>
                  {!p.available && <span className="text-[10px] text-g-50/40 block">Coming soon</span>}
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Order summary */}
        <div className="space-y-5">
          <div className="glass-card p-5">
            <h3 className="font-semibold text-white mb-4">Order Summary</h3>
            <div className="space-y-3 max-h-56 overflow-y-auto hide-scrollbar">
              {items.map(item => (
                <div key={item.productId} className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-lg bg-g-600 flex-shrink-0 overflow-hidden">
                    <img src={item.image || '/placeholder-product.jpg'} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs text-white font-medium truncate">{item.name}</p>
                    <p className="text-xs text-g-50/50">× {item.quantity}</p>
                  </div>
                  <span className="text-sm font-semibold flex-shrink-0">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <hr className="border-white/[0.06] my-4" />

            {/* Coupon */}
            <div className="flex gap-2 mb-4">
              <div className="flex-1 glass-input flex items-center gap-2 px-3 py-2.5">
                <Tag className="w-3.5 h-3.5 text-g-50/40" />
                <input type="text" placeholder="Promo code" value={couponCode}
                  onChange={e => setCouponCode(e.target.value.toUpperCase())}
                  className="bg-transparent text-xs outline-none w-full text-white placeholder-g-50/40" />
              </div>
              <button onClick={applyCoupon} disabled={couponLoading}
                className="btn-glass text-xs px-3 flex-shrink-0 flex items-center gap-1">
                {couponLoading ? <Loader2 className="w-3 h-3 animate-spin" /> : 'Apply'}
              </button>
            </div>
            {couponData && (
              <div className="glass-badge bg-green-500/20 border-green-400/30 text-green-300 text-xs mb-4 flex items-center gap-1.5">
                ✓ {couponData.code} — Saved {formatPrice(couponData.discount)}
              </div>
            )}

            {/* Totals */}
            <div className="space-y-2.5 text-sm">
              <div className="flex justify-between text-g-50/70"><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div>
              {couponData && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatPrice(discount)}</span></div>}
              <div className="flex justify-between text-g-50/70">
                <span>Delivery</span>
                <span>{cartTotal >= (deliveryArea === 'inside_dhaka' ? 1000 : 1500) ? <span className="text-green-400">FREE</span> : formatPrice(deliveryCharge)}</span>
              </div>
              <hr className="border-white/[0.06]" />
              <div className="flex justify-between text-white font-bold text-base">
                <span>Total</span><span>{formatPrice(finalTotal)}</span>
              </div>
            </div>
          </div>

          <button
            onClick={placeOrder}
            disabled={loading || !address.fullName || !address.phone || !address.address || !address.city}
            className="btn-accent w-full py-4 text-base flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (paymentMethod === 'COD' ? '🛍️ Place Order (COD)' : '💳 Pay Now')}
          </button>

          <p className="text-xs text-g-50/40 text-center">
            By placing order, you agree to our Terms & Conditions
          </p>
        </div>
      </div>
    </div>
  );
}
