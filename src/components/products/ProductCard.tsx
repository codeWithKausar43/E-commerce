// src/components/products/ProductCard.tsx — Glass product card (Hydration-Safe & Image-Guaranteed)
'use client';
import Link from 'next/link';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { useCartStore, useWishlistStore } from '@/store/cart';
import { formatPrice, calcDiscountPercent, getImageUrl, parseImages } from '@/lib/utils';
import { cn } from '@/lib/utils';
import toast from 'react-hot-toast';
import { useState, useEffect } from 'react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number | null;
  images: string;
  stock: number;
  isFeatured?: boolean;
  isNew?: boolean;
  avgRating?: number;
  reviewCount?: number;
  category?: { name: string } | null;
  shortDesc?: string | null;
}

export default function ProductCard({ product }: { product: Product }) {
  const [mounted, setMounted] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { addItem, openCart } = useCartStore();
  const { toggle, has } = useWishlistStore();

  useEffect(() => {
    setMounted(true);
  }, []);

  const isWishlisted = mounted ? has(product.id) : false;
  const images = parseImages(product.images);
  const rawImage = images[0];
  const image = imgError || !rawImage ? '/placeholder-product.jpg' : getImageUrl(rawImage);
  const discount = calcDiscountPercent(product.price, product.comparePrice ?? null);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock === 0) {
      toast.error('Out of stock');
      return;
    }
    addItem({
      id: product.id,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: image,
      stock: product.stock,
    });
    toast.success(`${product.name} added to cart!`);
    openCart();
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(product.id);
    toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist');
  };

  return (
    <Link href={`/products/${product.slug}`}>
      <div className="product-card h-full flex flex-col group">
        {/* Image Container with high contrast background */}
        <div className="relative overflow-hidden rounded-t-glass aspect-square bg-[#132213] flex items-center justify-center p-3">
          <img
            src={image}
            alt={product.name}
            className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500 shadow-md"
            onError={() => setImgError(true)}
            loading="lazy"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
            {product.isNew && (
              <span className="glass-badge bg-blue-500/30 border-blue-400/40 text-blue-200 text-[10px] shadow">
                NEW
              </span>
            )}
            {discount > 0 && (
              <span className="glass-badge bg-red-500/30 border-red-400/40 text-red-200 text-[10px] shadow">
                -{discount}%
              </span>
            )}
            {product.isFeatured && (
              <span className="glass-badge text-[10px] bg-yellow-500/20 border-yellow-400/40 text-yellow-200 shadow">
                ★ Featured
              </span>
            )}
          </div>

          {/* Quick actions */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <button
              onClick={handleWishlist}
              className={cn(
                'w-9 h-9 glass-card flex items-center justify-center hover:scale-110 transition-all shadow-md',
                isWishlisted && 'bg-red-500/30 border-red-400/40'
              )}
            >
              <Heart
                className={cn('w-4 h-4', isWishlisted ? 'text-red-400 fill-red-400' : 'text-white')}
              />
            </button>
            <div className="w-9 h-9 glass-card flex items-center justify-center hover:scale-110 transition-all shadow-md">
              <Eye className="w-4 h-4 text-white" />
            </div>
          </div>

          {/* OOS overlay */}
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center rounded-t-glass z-20">
              <span className="glass-badge bg-red-500/40 border-red-400/50 text-red-200 font-bold">
                Out of Stock
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-4 flex flex-col flex-1">
          {product.category && (
            <span className="text-xs text-accent-glow font-medium mb-1">
              {product.category.name}
            </span>
          )}
          <h3 className="font-semibold text-white text-sm leading-snug mb-1 group-hover:text-g-100 transition-colors line-clamp-2">
            {product.name}
          </h3>
          {product.shortDesc && (
            <p className="text-xs text-g-50/50 mb-2 line-clamp-1">{product.shortDesc}</p>
          )}

          {/* Rating */}
          {(product.avgRating ?? 0) > 0 && (
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className={cn(
                    'w-3 h-3',
                    s <= Math.round(product.avgRating!)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-g-400'
                  )}
                />
              ))}
              <span className="text-xs text-g-50/50 ml-1">({product.reviewCount})</span>
            </div>
          )}

          {/* Price & Cart */}
          <div className="flex items-center justify-between mt-auto pt-2">
            <div>
              <span className="font-bold text-white text-base">{formatPrice(product.price)}</span>
              {product.comparePrice && product.comparePrice > product.price && (
                <span className="text-xs text-g-50/40 line-through ml-1.5">
                  {formatPrice(product.comparePrice)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock === 0}
              className={cn(
                'w-9 h-9 rounded-xl flex items-center justify-center transition-all',
                product.stock === 0
                  ? 'bg-g-600/50 cursor-not-allowed text-g-50/30'
                  : 'btn-accent p-0 hover:scale-110 shadow-accent'
              )}
            >
              <ShoppingCart className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
