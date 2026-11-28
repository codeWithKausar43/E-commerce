// src/app/admin/page.tsx — Admin Dashboard Overview
import { prisma } from '@/lib/prisma';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import { ShoppingBag, Users, Package, TrendingUp, AlertTriangle, ArrowUpRight, Clock } from 'lucide-react';
import Link from 'next/link';

export const metadata = { title: 'Dashboard' };

export default async function AdminDashboard() {
  const [
    totalOrders, pendingOrders, totalProducts, totalCustomers,
    totalRevenue, recentOrders, lowStockProducts
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.count({ where: { status: 'PENDING' } }),
    prisma.product.count({ where: { isActive: true } }),
    prisma.user.count({ where: { role: 'CUSTOMER' } }),
    prisma.order.aggregate({ where: { status: { not: 'CANCELLED' } }, _sum: { total: true } }),
    prisma.order.findMany({
      take: 8, orderBy: { createdAt: 'desc' },
      include: { user: { select: { name: true, email: true } }, items: { take: 1 } },
    }),
    prisma.product.findMany({
      where: { stock: { lte: 5 }, isActive: true },
      select: { id: true, name: true, stock: true, sku: true },
      take: 5,
    }),
  ]);

  const statCards = [
    { label: 'Total Revenue', value: formatPrice(totalRevenue._sum.total ?? 0), icon: TrendingUp, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/20' },
    { label: 'Total Orders', value: totalOrders.toLocaleString(), icon: ShoppingBag, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
    { label: 'Products', value: totalProducts.toLocaleString(), icon: Package, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
    { label: 'Customers', value: totalCustomers.toLocaleString(), icon: Users, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20' },
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
        <p className="text-g-50/60 text-sm mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(card => (
          <div key={card.label} className="glass-card p-5">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${card.bg}`}>
                <card.icon className={`w-5 h-5 ${card.color}`} />
              </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{card.value}</div>
            <div className="text-g-50/60 text-sm">{card.label}</div>
          </div>
        ))}
      </div>

      {/* Pending orders badge */}
      {pendingOrders > 0 && (
        <div className="glass-card border border-yellow-500/20 bg-yellow-500/5 p-4 flex items-center gap-3">
          <Clock className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <div>
            <span className="text-yellow-300 font-semibold">{pendingOrders} pending orders</span>
            <span className="text-g-50/60 text-sm ml-2">awaiting confirmation</span>
          </div>
          <Link href="/admin/orders?status=PENDING" className="ml-auto btn-glass text-sm py-2 px-4 text-yellow-300 border-yellow-500/30">
            Review →
          </Link>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Orders */}
        <div className="lg:col-span-2 glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-white">Recent Orders</h2>
            <Link href="/admin/orders" className="text-accent-glow text-sm hover:underline flex items-center gap-1">
              View all <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.length === 0 ? (
              <p className="text-g-50/50 text-sm text-center py-8">No orders yet</p>
            ) : recentOrders.map(order => (
              <Link key={order.id} href={`/admin/orders/${order.id}`}
                className="flex items-center gap-4 p-3 rounded-glass hover:bg-white/[0.04] transition-all group">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-sm font-medium text-white group-hover:text-accent-glow transition-colors truncate">
                      {order.orderNumber}
                    </span>
                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border', getStatusColor(order.status))}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-xs text-g-50/50">{order.user?.name} • {formatDate(order.createdAt)}</p>
                </div>
                <span className="text-sm font-bold text-white flex-shrink-0">{formatPrice(order.total)}</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Low stock */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-orange-400" /> Low Stock
            </h2>
            <Link href="/admin/products" className="text-accent-glow text-xs hover:underline">View all</Link>
          </div>
          <div className="space-y-3">
            {lowStockProducts.length === 0 ? (
              <p className="text-green-400 text-sm text-center py-6">✓ All products well-stocked</p>
            ) : lowStockProducts.map(p => (
              <Link key={p.id} href={`/admin/products/${p.id}/edit`}
                className="flex items-center justify-between p-3 rounded-glass hover:bg-white/[0.04] transition-all group">
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate group-hover:text-accent-glow transition-colors">{p.name}</p>
                  <p className="text-xs text-g-50/50">{p.sku}</p>
                </div>
                <span className={cn('text-sm font-bold', p.stock === 0 ? 'text-red-400' : 'text-orange-400')}>
                  {p.stock} left
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="glass-card p-5">
        <h2 className="font-semibold text-white mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          {[
            { href: '/admin/products/new', label: '+ Add Product' },
            { href: '/admin/categories/new', label: '+ Add Category' },
            { href: '/admin/coupons/new', label: '+ Create Coupon' },
            { href: '/admin/orders', label: 'Manage Orders' },
          ].map(a => (
            <Link key={a.href} href={a.href} className="btn-glass text-sm py-2.5 px-5">{a.label}</Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ');
}
