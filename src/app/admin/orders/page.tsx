import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import { ShoppingBag, Eye, Search } from 'lucide-react';
import OrderStatusSelect from './OrderStatusSelect';

export const metadata = { title: 'Orders' };

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: { page?: string; status?: string; search?: string };
}) {
  const page = parseInt(searchParams.page ?? '1');
  const status = searchParams.status ?? '';
  const search = searchParams.search ?? '';
  const limit = 15;

  const where: any = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { orderNumber: { contains: search } },
      { user: { name: { contains: search } } },
      { user: { email: { contains: search } } },
    ];
  }

  const [orders, total, counts] = await Promise.all([
    prisma.order.findMany({
      where,
      include: {
        user: { select: { name: true, email: true, phone: true } },
        items: true,
      },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.order.count({ where }),
    prisma.order.groupBy({
      by: ['status'],
      _count: true,
    }),
  ]);

  const countMap = counts.reduce((acc: any, curr) => {
    acc[curr.status] = curr._count;
    return acc;
  }, {});

  const statuses = [
    { label: 'All Orders', value: '' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Confirmed', value: 'CONFIRMED' },
    { label: 'Processing', value: 'PROCESSING' },
    { label: 'Shipped', value: 'SHIPPED' },
    { label: 'Delivered', value: 'DELIVERED' },
    { label: 'Cancelled', value: 'CANCELLED' },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-white">Order Management</h1>
        <p className="text-g-50/60 text-sm mt-1">{total} total orders found</p>
      </div>

      {/* Status filter tabs */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
        {statuses.map((s) => {
          const count = s.value ? countMap[s.value] || 0 : Object.values(countMap).reduce((a: any, b: any) => a + b, 0);
          const active = status === s.value;
          return (
            <Link
              key={s.label}
              href={`/admin/orders?status=${s.value}${search ? `&search=${search}` : ''}`}
              className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                active
                  ? 'bg-accent text-white border-accent shadow-accent'
                  : 'glass-card-sm text-g-50/70 hover:text-white border-white/[0.06]'
              }`}
            >
              {s.label} ({count || 0})
            </Link>
          );
        })}
      </div>

      {/* Search */}
      <form className="flex gap-3 max-w-md">
        <input
          name="search"
          defaultValue={search}
          placeholder="Search by Order # or Customer..."
          className="glass-input flex-1 px-4 py-2.5 text-sm"
        />
        {status && <input type="hidden" name="status" value={status} />}
        <button type="submit" className="btn-glass text-sm px-4">
          <Search className="w-4 h-4" />
        </button>
      </form>

      {/* Orders Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['Order ID', 'Customer', 'Items', 'Total', 'Payment', 'Status', 'Date', 'Action'].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-g-50/50 uppercase tracking-wider px-4 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {orders.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-16 text-g-50/50">
                    No orders matching criteria
                  </td>
                </tr>
              ) : (
                orders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="px-4 py-3 font-semibold text-sm text-white">{o.orderNumber}</td>
                    <td className="px-4 py-3">
                      <p className="text-sm font-medium text-white">{o.user?.name || 'Guest'}</p>
                      <p className="text-xs text-g-50/40">{o.user?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-sm text-g-50/70">
                      {o.items.length} item{o.items.length > 1 ? 's' : ''}
                    </td>
                    <td className="px-4 py-3 font-bold text-sm text-white">{formatPrice(o.total)}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs text-g-50/80 font-medium">{o.paymentMethod}</span>
                      <p className="text-[10px] text-g-50/50">{o.paymentStatus}</p>
                    </td>
                    <td className="px-4 py-3">
                      <OrderStatusSelect orderId={o.id} currentStatus={o.status} />
                    </td>
                    <td className="px-4 py-3 text-xs text-g-50/60">{formatDate(o.createdAt)}</td>
                    <td className="px-4 py-3">
                      <Link href={`/admin/orders/${o.id}`} className="icon-btn text-accent-glow hover:text-white">
                        <Eye className="w-4 h-4" />
                      </Link>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
