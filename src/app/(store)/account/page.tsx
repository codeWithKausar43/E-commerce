import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ShoppingBag, MapPin, User, LogOut } from 'lucide-react';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';

export const metadata = { title: 'My Account' };

export default async function CustomerAccountPage() {
  const session = await auth();
  if (!session) redirect('/login?callbackUrl=/account');

  const user = await prisma.user.findUnique({
    where: { id: (session.user as any).id },
    include: {
      orders: {
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: { items: true },
      },
      addresses: true,
    },
  });

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-8">
      <div>
        <h1 className="section-title">My Account</h1>
        <p className="text-g-50/60 text-sm mt-1">Manage your profile, orders, and addresses</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="glass-card p-6 text-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center font-bold text-accent-glow text-xl mx-auto">
            {user?.name?.[0] || 'U'}
          </div>
          <div>
            <h2 className="text-lg font-bold text-white">{user?.name}</h2>
            <p className="text-xs text-g-50/60">{user?.email}</p>
            {user?.phone && <p className="text-xs text-g-50/60 mt-0.5">{user.phone}</p>}
          </div>
          <div className="pt-4 border-t border-white/[0.06] flex justify-center gap-2">
            <Link href="/account/orders" className="btn-glass text-xs py-2 px-3">
              All Orders
            </Link>
          </div>
        </div>

        {/* Quick Stats / Recent Orders */}
        <div className="md:col-span-2 glass-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold text-white flex items-center gap-2">
              <ShoppingBag className="w-4 h-4 text-accent-glow" /> Recent Orders
            </h2>
            <Link href="/account/orders" className="text-xs text-accent-glow hover:underline">
              View All
            </Link>
          </div>

          <div className="space-y-3">
            {user?.orders.length === 0 ? (
              <p className="text-g-50/50 text-xs py-6 text-center">No orders placed yet</p>
            ) : (
              user?.orders.map((o) => (
                <Link
                  key={o.id}
                  href={`/account/orders/${o.id}`}
                  className="flex items-center justify-between p-3 rounded-xl hover:bg-white/[0.04] transition-all border border-white/[0.04]"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-white">{o.orderNumber}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${getStatusColor(o.status)}`}>
                        {o.status}
                      </span>
                    </div>
                    <p className="text-[10px] text-g-50/50 mt-1">{formatDate(o.createdAt)}</p>
                  </div>
                  <span className="text-sm font-bold text-white">{formatPrice(o.total)}</span>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
