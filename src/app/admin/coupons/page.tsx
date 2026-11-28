import { prisma } from '@/lib/prisma';
import CouponManager from './CouponManager';

export const metadata = { title: 'Coupons' };

export default async function AdminCouponsPage() {
  const coupons = await prisma.coupon.findMany({
    orderBy: { createdAt: 'desc' },
    include: { _count: { select: { orders: true } } },
  });

  return <CouponManager initialCoupons={coupons} />;
}
