// src/app/(store)/page.tsx — HOMEPAGE
import { prisma } from '@/lib/prisma';
import HomeHero from '@/components/home/HomeHero';
import CategoryGrid from '@/components/home/CategoryGrid';
import FeaturedProducts from '@/components/home/FeaturedProducts';
import PromoBanner from '@/components/home/PromoBanner';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import TestimonialsSection from '@/components/home/TestimonialsSection';

export default async function HomePage() {
  // Fetch data server-side
  const [categories, featuredProducts, newProducts] = await Promise.all([
    prisma.category.findMany({
      where: { isActive: true, parentId: null },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isFeatured: true },
      include: {
        category: { select: { name: true, slug: true } },
        reviews: { where: { isApproved: true }, select: { rating: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 8,
    }),
    prisma.product.findMany({
      where: { isActive: true, isNew: true },
      include: {
        category: { select: { name: true, slug: true } },
        reviews: { where: { isApproved: true }, select: { rating: true } },
      },
      orderBy: { createdAt: 'desc' },
      take: 4,
    }),
  ]);

  const enriched = (products: typeof featuredProducts) =>
    products.map(p => ({
      ...p,
      avgRating: p.reviews.length ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length : 0,
      reviewCount: p.reviews.length,
    }));

  return (
    <div className="animate-fade-in">
      <HomeHero />
      <CategoryGrid categories={categories} />
      <FeaturedProducts products={enriched(featuredProducts)} />
      <PromoBanner />
      <FeaturedProducts products={enriched(newProducts)} title="New Arrivals" subtitle="Fresh Ayurvedic innovations" badge="🌱 New" />
      <WhyChooseUs />
      <TestimonialsSection />
    </div>
  );
}
