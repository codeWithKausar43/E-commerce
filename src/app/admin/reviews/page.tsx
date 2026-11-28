import { prisma } from '@/lib/prisma';
import ReviewManager from './ReviewManager';

export const metadata = { title: 'Reviews' };

export default async function AdminReviewsPage() {
  const reviews = await prisma.review.findMany({
    include: {
      user: { select: { name: true, email: true } },
      product: { select: { name: true, slug: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  return <ReviewManager initialReviews={reviews} />;
}
