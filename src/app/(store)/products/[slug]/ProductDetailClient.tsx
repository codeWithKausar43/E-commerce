// src/app/(store)/products/[slug]/ProductDetailClient.tsx — Hydration-Safe Product Details
'use client';
import { useState, useEffect } from 'react';
import { useCartStore } from '@/store/cart';
import { useWishlistStore } from '@/store/cart';
import { formatPrice, parseImages, calcDiscountPercent, getImageUrl } from '@/lib/utils';
import { ShoppingCart, Heart, Star, Minus, Plus, Shield, Truck, RefreshCw, Award } from 'lucide-react';
import Link from 'next/link';
import toast from 'react-hot-toast';
import ProductCard from '@/components/products/ProductCard';
import { cn } from '@/lib/utils';

export default function ProductDetailClient({ product, related }: { product: any; related: any[] }) {
  const [mounted, setMounted] = useState(false);
  const [qty, setQty] = useState(1);
  const [activeImg, setActiveImg] = useState(0);
  const [activeTab, setActiveTab] = useState<'desc' | 'reviews'>('desc');
  const { addItem, openCart } = useCartStore();
  const { toggle, has } = useWishlistStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWishlisted = mounted ? has(product.id) : false;
  const images = parseImages(product.images);
  const discount = calcDiscountPercent(product.price, product.comparePrice);

  const handleAddToCart = () => {
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: images[0] ?? '',
      stock: product.stock,
      quantity: qty,
    });
    toast.success(`${product.name} added to cart!`);
    openCart();
  };

  const ratingCounts = [5, 4, 3, 2, 1].map((r) => ({
    r,
    count: product.reviews.filter((x: any) => x.rating === r).length,
  }));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-g-50/50 mb-8">
        <Link href="/" className="hover:text-white transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/products" className="hover:text-white transition-colors">
          Products
        </Link>
        {product.category && (
          <>
            <span>/</span>
            <Link
              href={`/products?category=${product.category.slug}`}
              className="hover:text-white transition-colors"
            >
              {product.category.name}
            </Link>
          </>
        )}
        <span>/</span>
        <span className="text-white truncate">{product.name}</span>
      </div>

      {/* Product section */}
      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Images */}
        <div>
          <div className="glass-card overflow-hidden aspect-square mb-4 relative bg-[#132213] flex items-center justify-center p-4">
            <img
              src={getImageUrl(images[activeImg])}
              alt={product.name}
              className="w-full h-full object-cover rounded-2xl shadow-lg"
              onError={(e) => {
                (e.target as any).src = '/placeholder-product.jpg';
              }}
            />
            {discount > 0 && (
              <span className="absolute top-4 left-4 glass-badge bg-red-500/30 border-red-400/40 text-red-200">
                -{discount}% OFF
              </span>
            )}
          </div>
          {images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto hide-scrollbar">
              {images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className={cn(
                    'w-20 h-20 flex-shrink-0 rounded-glass overflow-hidden border-2 transition-all p-1 bg-[#132213]',
                    i === activeImg ? 'border-accent-glow' : 'border-transparent opacity-60 hover:opacity-100'
                  )}
                >
                  <img
                    src={getImageUrl(img)}
                    alt=""
                    className="w-full h-full object-cover rounded"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          {product.category && (
            <Link
              href={`/products?category=${product.category.slug}`}
              className="text-accent-glow text-sm font-medium hover:underline"
            >
              {product.category.name}
            </Link>
          )}
          <h1 className="text-2xl md:text-3xl font-bold text-white mt-2 mb-3">
            {product.name}
          </h1>

          {product.shortDesc && (
            <p className="text-g-50/70 text-base mb-4">{product.shortDesc}</p>
          )}

          {/* Rating */}
          {product.avgRating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className={cn(
                      'w-4 h-4',
                      s <= Math.round(product.avgRating)
                        ? 'text-yellow-400 fill-yellow-400'
                        : 'text-g-400'
                    )}
                  />
                ))}
              </div>
              <span className="text-g-50/70 text-sm">
                {product.avgRating.toFixed(1)} ({product.reviews.length} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-3xl font-bold text-white">{formatPrice(product.price)}</span>
            {product.comparePrice > product.price && (
              <span className="text-g-50/40 text-lg line-through">
                {formatPrice(product.comparePrice)}
              </span>
            )}
            {discount > 0 && (
              <span className="glass-badge bg-green-500/20 border-green-400/30 text-green-300">
                Save {discount}%
              </span>
            )}
          </div>

          {/* Stock */}
          <div className="flex items-center gap-2 mb-6">
            <div
              className={cn(
                'w-2 h-2 rounded-full',
                product.stock > 0 ? 'bg-green-400' : 'bg-red-400'
              )}
            />
            <span
              className={cn('text-sm font-medium', product.stock > 0 ? 'text-green-400' : 'text-red-400')}
            >
              {product.stock > 0 ? `In Stock (${product.stock} available)` : 'Out of Stock'}
            </span>
          </div>

          {/* Qty selector */}
          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <span className="text-g-50/70 text-sm">Quantity:</span>
              <div className="flex items-center glass-card-sm rounded-xl overflow-hidden">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 hover:bg-white/[0.08] transition-all"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="px-5 py-3 font-semibold min-w-[48px] text-center border-x border-white/[0.06]">
                  {qty}
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(product.stock, q + 1))}
                  className="px-4 py-3 hover:bg-white/[0.08] transition-all"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className="btn-accent flex items-center justify-center gap-2 flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ShoppingCart className="w-5 h-5" /> Add to Cart
            </button>
            <button
              onClick={() => {
                toggle(product.id);
                toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
              }}
              className={cn(
                'btn-glass flex items-center justify-center gap-2 sm:w-auto sm:px-5',
                isWishlisted && 'border-red-400/40 bg-red-500/20'
              )}
            >
              <Heart className={cn('w-5 h-5', isWishlisted ? 'text-red-400 fill-red-400' : '')} />
              {isWishlisted ? 'Wishlisted' : 'Wishlist'}
            </button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { icon: Shield, text: 'No Side Effects' },
              { icon: Award, text: 'Lab Certified' },
              { icon: Truck, text: 'Fast Delivery' },
              { icon: RefreshCw, text: '15-Day Returns' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="glass-card-sm flex items-center gap-2 px-3 py-2.5">
                <Icon className="w-4 h-4 text-accent-glow flex-shrink-0" />
                <span className="text-xs text-g-50/70">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs: Description / Reviews */}
      <div className="mb-16">
        <div className="flex gap-1 glass-card-sm p-1 rounded-glass inline-flex mb-6">
          {(['desc', 'reviews'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                'px-5 py-2.5 rounded-xl text-sm font-medium transition-all',
                tab === activeTab
                  ? 'bg-accent text-white shadow-accent'
                  : 'text-g-50/70 hover:text-white'
              )}
            >
              {tab === 'desc' ? 'Description' : `Reviews (${product.reviews.length})`}
            </button>
          ))}
        </div>

        {activeTab === 'desc' ? (
          <div className="glass-card p-6 md:p-8">
            <p className="text-g-50/80 leading-relaxed whitespace-pre-line">
              {product.description || 'No description available.'}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {product.reviews.length === 0 ? (
              <div className="glass-card p-10 text-center">
                <Star className="w-10 h-10 text-g-50/20 mx-auto mb-3" />
                <p className="text-g-50/50">No reviews yet. Be the first to review!</p>
              </div>
            ) : (
              <>
                {/* Summary */}
                <div className="glass-card p-6 flex flex-col md:flex-row gap-6">
                  <div className="text-center md:border-r md:border-white/[0.06] md:pr-6">
                    <div className="text-5xl font-bold text-white mb-1">
                      {product.avgRating.toFixed(1)}
                    </div>
                    <div className="flex justify-center mb-1">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={cn(
                            'w-4 h-4',
                            s <= Math.round(product.avgRating)
                              ? 'text-yellow-400 fill-yellow-400'
                              : 'text-g-400'
                          )}
                        />
                      ))}
                    </div>
                    <p className="text-xs text-g-50/50">{product.reviews.length} reviews</p>
                  </div>
                  <div className="flex-1 space-y-2">
                    {ratingCounts.map(({ r, count }) => (
                      <div key={r} className="flex items-center gap-3">
                        <span className="text-xs text-g-50/60 w-4">{r}★</span>
                        <div className="flex-1 h-2 bg-g-600 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-yellow-400 rounded-full transition-all"
                            style={{
                              width: `${
                                product.reviews.length
                                  ? (count / product.reviews.length) * 100
                                  : 0
                              }%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-g-50/50 w-5 text-right">{count}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Review list */}
                {product.reviews.map((r: any) => (
                  <div key={r.id} className="glass-card p-5">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white font-bold flex-shrink-0">
                        {r.user?.name?.[0] ?? '?'}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <p className="font-medium text-white text-sm">
                            {r.user?.name ?? 'Anonymous'}
                          </p>
                          <div className="flex">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <Star
                                key={s}
                                className={cn(
                                  'w-3.5 h-3.5',
                                  s <= r.rating
                                    ? 'text-yellow-400 fill-yellow-400'
                                    : 'text-g-400'
                                )}
                              />
                            ))}
                          </div>
                        </div>
                        {r.title && (
                          <p className="text-sm font-medium text-g-50/80 mt-1">{r.title}</p>
                        )}
                      </div>
                    </div>
                    {r.body && <p className="text-g-50/70 text-sm leading-relaxed">{r.body}</p>}
                  </div>
                ))}
              </>
            )}
          </div>
        )}
      </div>

      {/* Related products */}
      {related.length > 0 && (
        <div>
          <h2 className="section-title mb-6">Related Products</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
