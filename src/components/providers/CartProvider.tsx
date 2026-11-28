'use client';
import { useEffect } from 'react';
import { useCartStore } from '@/store/cart';

export function CartProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useWishlistStore.persist.rehydrate();
  }, []);
  return <>{children}</>;
}

// Need to import wishlist too
import { useWishlistStore } from '@/store/cart';
