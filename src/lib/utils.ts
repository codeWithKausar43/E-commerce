// src/lib/utils.ts — Utility helpers
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString('en-IN')}`;
}

export function formatDate(date: string | Date): string {
  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit', month: 'short', year: 'numeric',
  });
}

export function generateOrderNumber(): string {
  const timestamp = Date.now().toString().slice(-6);
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `VW-${timestamp}-${random}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function truncate(str: string, n: number): string {
  return str.length > n ? `${str.substring(0, n)}...` : str;
}

export function getImageUrl(image: string | null | undefined): string {
  if (!image) return '/placeholder-product.jpg';
  if (image.startsWith('http')) return image;
  return image;
}

export function parseImages(images: string | null): string[] {
  if (!images) return ['/placeholder-product.jpg'];
  try {
    const parsed = JSON.parse(images);
    if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    if (typeof parsed === 'string') return [parsed];
    return ['/placeholder-product.jpg'];
  } catch {
    return images ? [images] : ['/placeholder-product.jpg'];
  }
}

export function calcDiscountPercent(price: number, comparePrice: number | null): number {
  if (!comparePrice || comparePrice <= price) return 0;
  return Math.round(((comparePrice - price) / comparePrice) * 100);
}

export function getStatusColor(status: string): string {
  const map: Record<string, string> = {
    PENDING: 'status-pending',
    CONFIRMED: 'status-confirmed',
    PROCESSING: 'status-confirmed',
    SHIPPED: 'status-shipped',
    DELIVERED: 'status-delivered',
    CANCELLED: 'status-cancelled',
    RETURNED: 'status-cancelled',
    REFUNDED: 'status-cancelled',
  };
  return map[status] ?? 'status-pending';
}
