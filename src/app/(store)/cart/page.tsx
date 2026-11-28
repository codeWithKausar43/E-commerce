'use client';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/utils';
import Link from 'next/link';
import { Minus, Plus, Trash2, ArrowRight, ShoppingCart } from 'lucide-react';

export default function CartPage() {
  const { items, updateQuantity, removeItem, total, clearCart } = useCartStore();
  const cartTotal = total();

  if (items.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center animate-fade-in">
        <div className="w-20 h-20 glass-card flex items-center justify-center mx-auto mb-6">
          <ShoppingCart className="w-10 h-10 text-g-50/40" />
        </div>
        <h1 className="text-2xl font-bold text-white mb-2">Your Cart is Empty</h1>
        <p className="text-g-50/60 text-sm mb-6">Explore our herbal wellness products and add your favorites.</p>
        <Link href="/products" className="btn-accent inline-flex items-center gap-2">
          Shop Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="flex items-center justify-between mb-8">
        <h1 className="section-title">Shopping Cart ({items.length})</h1>
        <button onClick={clearCart} className="text-xs text-red-400 hover:text-red-300">
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div key={`${item.productId}-${item.variantId}`} className="glass-card p-4 flex gap-4 items-center">
              <div className="w-20 h-20 rounded-xl bg-g-700 overflow-hidden flex-shrink-0">
                <img
                  src={item.image || '/placeholder-product.jpg'}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.productId}`} className="font-semibold text-white text-sm hover:text-accent-glow truncate block">
                  {item.name}
                </Link>
                {item.variant && <p className="text-xs text-g-50/50 mt-0.5">{item.variant}</p>}
                <p className="text-accent-glow font-bold text-sm mt-1">{formatPrice(item.price)}</p>

                <div className="flex items-center gap-2 mt-3">
                  <div className="flex items-center glass-card-sm rounded-lg overflow-hidden">
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity - 1, item.variantId)}
                      className="px-2.5 py-1 hover:bg-white/[0.08]"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="px-3 py-1 font-semibold text-xs border-x border-white/[0.06]">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.productId, item.quantity + 1, item.variantId)}
                      disabled={item.quantity >= item.stock}
                      className="px-2.5 py-1 hover:bg-white/[0.08]"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <span className="text-xs text-g-50/50 ml-auto font-medium">
                    Total: {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => removeItem(item.productId, item.variantId)}
                className="icon-btn text-red-400 hover:text-red-300 self-start"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Order summary */}
        <div className="glass-card p-6 space-y-4 h-fit">
          <h2 className="font-semibold text-white text-base">Cart Summary</h2>
          <div className="space-y-2 text-sm text-g-50/80">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-white">{formatPrice(cartTotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery Fee</span>
              <span className="text-xs text-g-50/60">Calculated at checkout</span>
            </div>
          </div>
          <hr className="border-white/[0.06]" />
          <div className="flex justify-between text-base font-bold text-white">
            <span>Estimated Total</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>
          <Link href="/checkout" className="btn-accent w-full py-3.5 flex items-center justify-center gap-2 mt-4">
            Proceed to Checkout <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
