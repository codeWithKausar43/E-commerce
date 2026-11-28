// src/components/cart/CartDrawer.tsx — Glass Cart Sidebar (Hydration-Safe)
'use client';
import { useCartStore } from '@/store/cart';
import { X, ShoppingCart, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { formatPrice, getImageUrl } from '@/lib/utils';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';

export default function CartDrawer() {
  const [mounted, setMounted] = useState(false);
  const { items: rawItems, isOpen, closeCart, removeItem, updateQuantity, total: getTotal } = useCartStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const items = mounted ? rawItems : [];
  const cartTotal = mounted ? getTotal() : 0;

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn(
          'fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={closeCart}
      />

      {/* Drawer */}
      <div
        className={cn(
          'fixed top-0 right-0 h-full w-full max-w-sm z-50 transition-transform duration-300 ease-in-out flex flex-col',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
        style={{
          background: 'rgba(10, 26, 10, 0.95)',
          backdropFilter: 'blur(24px)',
          borderLeft: '1px solid rgba(255,255,255,0.08)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-accent-glow" />
            <h2 className="font-semibold text-white text-lg">My Cart</h2>
            {items.length > 0 && (
              <span className="glass-badge">{items.length}</span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-white/[0.08] transition-all text-g-50/70 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-16">
              <div className="w-20 h-20 glass-card flex items-center justify-center">
                <ShoppingCart className="w-10 h-10 text-g-50/30" />
              </div>
              <div>
                <p className="text-white font-medium mb-1">Your cart is empty</p>
                <p className="text-g-50/50 text-sm">Add some products to continue</p>
              </div>
              <Link href="/products" onClick={closeCart} className="btn-accent text-sm py-2.5 px-5">
                Browse Products
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={`${item.productId}-${item.variantId}`}
                className="glass-card-sm p-3 flex gap-3 group"
              >
                {/* Image */}
                <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-g-700 p-1">
                  <img
                    src={getImageUrl(item.image)}
                    alt={item.name}
                    className="w-full h-full object-cover rounded"
                    onError={(e) => {
                      (e.target as any).src = '/placeholder-product.jpg';
                    }}
                  />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.name}</p>
                  {item.variant && (
                    <p className="text-xs text-g-50/50 mt-0.5">{item.variant}</p>
                  )}
                  <p className="text-accent-glow font-semibold text-sm mt-1">
                    {formatPrice(item.price)}
                  </p>

                  {/* Qty controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity - 1, item.variantId)
                      }
                      className="w-7 h-7 glass-card-sm flex items-center justify-center hover:bg-accent/20 transition-all rounded-lg"
                    >
                      <Minus className="w-3 h-3" />
                    </button>
                    <span className="text-sm font-semibold w-6 text-center">{item.quantity}</span>
                    <button
                      onClick={() =>
                        updateQuantity(item.productId, item.quantity + 1, item.variantId)
                      }
                      className="w-7 h-7 glass-card-sm flex items-center justify-center hover:bg-accent/20 transition-all rounded-lg"
                      disabled={item.quantity >= item.stock}
                    >
                      <Plus className="w-3 h-3" />
                    </button>
                    <span className="text-g-50/40 text-xs ml-auto">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>

                {/* Delete */}
                <button
                  onClick={() => removeItem(item.productId, item.variantId)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300 self-start mt-1"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-white/[0.08] space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-g-50/70 text-sm">Subtotal</span>
              <span className="text-white font-bold text-lg">{formatPrice(cartTotal)}</span>
            </div>
            <p className="text-g-50/50 text-xs">Delivery charges calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="flex items-center justify-center gap-2 btn-accent w-full text-center"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/cart"
              onClick={closeCart}
              className="flex items-center justify-center btn-glass w-full text-sm"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
