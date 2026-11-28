import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, User, MapPin, CreditCard, Clock, PackageCheck } from 'lucide-react';
import { formatPrice, formatDate, getStatusColor } from '@/lib/utils';
import OrderStatusSelect from '../OrderStatusSelect';

export const metadata = { title: 'Order Details' };

export default async function AdminOrderDetailPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: params.id },
    include: {
      user: true,
      address: true,
      items: {
        include: {
          product: { select: { slug: true, images: true } },
        },
      },
      statusHistory: { orderBy: { createdAt: 'desc' } },
      coupon: true,
    },
  });

  if (!order) notFound();

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Link href="/admin/orders" className="icon-btn">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-bold text-white">{order.orderNumber}</h1>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${getStatusColor(order.status)}`}>
                {order.status}
              </span>
            </div>
            <p className="text-g-50/60 text-xs mt-1">Placed on {formatDate(order.createdAt)}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-g-50/60">Update Status:</span>
          <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left: Items + History */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order items */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-4">Ordered Products ({order.items.length})</h2>
            <div className="divide-y divide-white/[0.04]">
              {order.items.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-12 h-12 rounded-lg bg-g-700 overflow-hidden flex-shrink-0">
                      <img
                        src={item.image || '/placeholder-product.jpg'}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{item.name}</p>
                      <p className="text-xs text-g-50/50">
                        {formatPrice(item.price)} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-white flex-shrink-0">
                    {formatPrice(item.total)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/[0.06] space-y-2 text-sm">
              <div className="flex justify-between text-g-50/70">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-400">
                  <span>Discount {order.coupon ? `(${order.coupon.code})` : ''}</span>
                  <span>-{formatPrice(order.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-g-50/70">
                <span>Delivery Charge</span>
                <span>{formatPrice(order.deliveryCharge)}</span>
              </div>
              <div className="flex justify-between text-white font-bold text-base pt-2 border-t border-white/[0.06]">
                <span>Total Amount</span>
                <span>{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {/* Status Timeline */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-accent-glow" /> Status Timeline
            </h2>
            <div className="space-y-4">
              {order.statusHistory.length === 0 ? (
                <p className="text-g-50/50 text-xs">No status updates logged yet</p>
              ) : (
                order.statusHistory.map((h, i) => (
                  <div key={h.id} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-accent-glow mt-1" />
                      {i < order.statusHistory.length - 1 && <div className="w-px flex-1 bg-white/[0.08]" />}
                    </div>
                    <div className="pb-3">
                      <p className="text-xs font-semibold text-white">{h.status}</p>
                      {h.note && <p className="text-xs text-g-50/60 mt-0.5">{h.note}</p>}
                      <p className="text-[10px] text-g-50/40 mt-0.5">{formatDate(h.createdAt)}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: Customer & Shipping Details */}
        <div className="space-y-6">
          {/* Customer */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <User className="w-4 h-4 text-accent-glow" /> Customer Details
            </h2>
            <div className="space-y-1.5 text-sm">
              <p className="text-white font-medium">{order.user?.name || 'Guest Customer'}</p>
              <p className="text-g-50/70 text-xs">{order.user?.email}</p>
              {order.user?.phone && <p className="text-g-50/70 text-xs">{order.user.phone}</p>}
            </div>
          </div>

          {/* Shipping Address */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent-glow" /> Shipping Address
            </h2>
            {order.address ? (
              <div className="space-y-1 text-sm text-g-50/80">
                <p className="font-medium text-white">{order.address.fullName}</p>
                <p className="text-xs text-g-50/70">{order.address.phone}</p>
                <p className="text-xs mt-2">{order.address.address}</p>
                <p className="text-xs">
                  {[order.address.area, order.address.city, order.address.district, order.address.postalCode]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            ) : (
              <p className="text-xs text-g-50/50">No address recorded</p>
            )}
          </div>

          {/* Payment */}
          <div className="glass-card p-6">
            <h2 className="font-semibold text-white mb-3 flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-accent-glow" /> Payment Info
            </h2>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-g-50/60">Method:</span>
                <span className="text-white font-medium">{order.paymentMethod}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-g-50/60">Payment Status:</span>
                <span className="text-accent-glow font-semibold">{order.paymentStatus}</span>
              </div>
              {order.paymentRef && (
                <div className="flex justify-between">
                  <span className="text-g-50/60">Transaction Ref:</span>
                  <span className="text-white font-mono">{order.paymentRef}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
