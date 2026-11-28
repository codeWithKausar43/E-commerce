import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import { ShoppingBag, ArrowLeft, Eye } from 'lucide-react';

export const metadata = { title: 'Order History' };

export default async function CustomerOrdersPage() {
  const session = await auth();
  if (!session) redirect('/login?callbackUrl=/account/orders');

  const orders = await prisma.order.findMany({
    where: { userId: (session.user as any).id },
    include: { items: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/account" className="icon-btn">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="section-title">Order History</h1>
          <p className="text-g-50/60 text-sm mt-0.5">{orders.length} total orders placed</p>
        </div>
      </div>

      <div className="space-y-4">
        {orders.length === 0 ? (
          <div className="glass-card p-10 text-center">
            <ShoppingBag className="w-10 h-10 text-g-50/30 mx-auto mb-3" />
            <p className="text-white font-medium mb-1">No orders yet</p>
            <p className="text-g-50/50 text-xs mb-4">Start your journey to holistic wellness</p>
            <Link href="/products" className="btn-accent text-xs py-2 px-4">
              Browse Products
            </Link>
          </div>
        ) : (
          orders.map((o) => (
            <div key={o.id} className="glass-card p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{o.orderNumber}</span>
                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${getStatusColor(o.status)}`}>
                      {o.status}
                    </span>
                  </div>
                  <p className="text-xs text-g-50/50 mt-0.5">Placed on {formatDate(o.createdAt)}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-base font-bold text-white">{formatPrice(o.total)}</span>
                  <Link href={`/account/orders/${o.id}`} className="btn-glass text-xs py-1.5 px-3 flex items-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> Details
                  </Link>
                </div>
              </div>

              <div className="flex gap-2 overflow-x-auto hide-scrollbar py-1">
                {o.items.map((item) => (
                  <div key={item.id} className="flex items-center gap-2 glass-card-sm p-2 rounded-lg flex-shrink-0">
                    <div className="w-10 h-10 rounded bg-g-700 overflow-hidden flex-shrink-0">
                      <img src={item.image || '/placeholder-product.jpg'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <p className="text-xs font-medium text-white truncate max-w-[140px]">{item.name}</p>
                      <p className="text-[10px] text-g-50/50">× {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
