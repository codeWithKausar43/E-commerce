// src/app/api/admin/stats/route.ts
import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const session = await auth();
    if (!session || !['SUPER_ADMIN', 'ADMIN'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const [
      totalOrders, pendingOrders, totalProducts, totalCustomers,
      totalRevenue, recentOrders, lowStockProducts,
      ordersByStatus, recentCompletedOrders
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({ where: { status: 'PENDING' } }),
      prisma.product.count({ where: { isActive: true } }),
      prisma.user.count({ where: { role: 'CUSTOMER' } }),
      prisma.order.aggregate({
        where: { status: { not: 'CANCELLED' } },
        _sum: { total: true },
      }),
      prisma.order.findMany({
        take: 10,
        orderBy: { createdAt: 'desc' },
        include: {
          user: { select: { name: true, email: true } },
          items: { take: 1 },
        },
      }),
      prisma.product.findMany({
        where: { stock: { lte: 5 }, isActive: true },
        select: { id: true, name: true, stock: true, sku: true },
        take: 10,
      }),
      prisma.order.groupBy({
        by: ['status'],
        _count: true,
      }),
      prisma.order.findMany({
        where: {
          createdAt: { gte: sevenDaysAgo },
          status: { not: 'CANCELLED' },
        },
        select: {
          createdAt: true,
          total: true,
        },
      }),
    ]);

    // Aggregate last 7 days revenue in JS (100% DB agnostic)
    const revenueMap: Record<string, { revenue: number; orders: number }> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const key = d.toISOString().split('T')[0];
      revenueMap[key] = { revenue: 0, orders: 0 };
    }

    recentCompletedOrders.forEach((order) => {
      const key = order.createdAt.toISOString().split('T')[0];
      if (revenueMap[key]) {
        revenueMap[key].revenue += order.total;
        revenueMap[key].orders += 1;
      }
    });

    const revenueData = Object.entries(revenueMap).map(([date, data]) => ({
      date,
      revenue: data.revenue,
      orders: data.orders,
    }));

    return NextResponse.json({
      stats: {
        totalOrders,
        pendingOrders,
        totalProducts,
        totalCustomers,
        totalRevenue: totalRevenue._sum.total ?? 0,
      },
      recentOrders,
      lowStockProducts,
      ordersByStatus,
      revenueData,
    });
  } catch (error) {
    console.error('[ADMIN STATS]', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
