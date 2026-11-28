import { auth } from '@/lib/auth';
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, Clock, MapPin, CreditCard } from 'lucide-react';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';

export const metadata = { title: 'Order Details' };

export default async function CustomerOrderDetailPage({ params }: { params: { id: string } }) {
  const session = await auth();
  if (!session) redirect(`/login?callbackUrl=/account/orders/${params.id}`);

  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      address: true,
      items: true,
      statusHistory: { orderBy: { createdAt: 'desc' } },
    },
  });

  if (!order || order.userId !== (session.user as any).id) notFound();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/account/orders" className="icon-btn">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="section-title text-xl">{order.orderNumber}</h1>
            <span className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border ${getStatusColor(order.status)}`}>
              {order.status}
            </span>
          </div>
          <p className="text-g-50/60 text-xs mt-0.5">Placed on {formatDate(order.createdAt)}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {/* Left: Items */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-4 text-sm">Ordered Items ({order.items.length})</h2>
            <div className="divide-y divide-white/[0.04]">
              {order.items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg bg-g-700 overflow-hidden flex-shrink-0">
                      <img src={item.image || '/placeholder-product.jpg'} alt="" className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{item.name}</p>
                      <p className="text-xs text-g-50/50">{formatPrice(item.price)} × {item.quantity}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-white">{formatPrice(item.total)}</span>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/[0.06] space-y-2 text-xs">
              <div className="flex justify-between text-g-50/70"><span>Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && <div className="flex justify-between text-green-400"><span>Discount</span><span>-{formatPrice(order.discount)}</span></div>}
              <div className="flex justify-between text-g-50/70"><span>Delivery Fee</span><span>{formatPrice(order.deliveryCharge)}</span></div>
              <div className="flex justify-between text-white font-bold text-sm pt-2 border-t border-white/[0.06]">
                <span>Total Amount</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-4 text-sm flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-glow" /> Order Progress
            </h2>
            <div className="space-y-3">
              {order.statusHistory.map((h, i) => (
                <div key={h.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <div className="w-2.5 h-2.5 rounded-full bg-accent-glow mt-1" />
                    {i < order.statusHistory.length - 1 && <div className="w-px flex-1 bg-white/[0.08]" />}
                  </div>
                  <div className="pb-2">
                    <p className="text-xs font-semibold text-white">{h.status}</p>
                    {h.note && <p className="text-xs text-g-50/60">{h.note}</p>}
                    <p className="text-[10px] text-g-50/40">{formatDate(h.createdAt)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Details */}
        <div className="space-y-6">
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-3 text-sm flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent-glow" /> Shipping Address
            </h2>
            {order.address ? (
              <div className="text-xs text-g-50/80 space-y-1">
                <p className="font-medium text-white">{order.address.fullName}</p>
                <p>{order.address.phone}</p>
                <p className="mt-2">{order.address.address}</p>
                <p>{[order.address.area, order.address.city].filter(Boolean).join(', ')}</p>
              </div>
            ) : (
              <p className="text-xs text-g-50/50">Standard shipping</p>
            )}
          </div>

          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-3 text-sm flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-accent-glow" /> Payment Details
            </h2>
            <div className="text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-g-50/60">Method:</span>
                <span className="text-white font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-g-50/60">Status:</span>
                <span className="text-accent-glow font-semibold">{order.paymentStatus}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
