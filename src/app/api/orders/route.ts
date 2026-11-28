// src/app/api/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { generateOrderNumber } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const user = session.user as any;
    const { searchParams } = new URL(req.url);
    const page  = parseInt(searchParams.get('page') ?? '1');
    const limit = parseInt(searchParams.get('limit') ?? '10');
    const status = searchParams.get('status');

    const where: any = {};
    if (!['SUPER_ADMIN', 'ADMIN'].includes(user.role)) {
      where.userId = user.id;
    }
    if (status) where.status = status;

    const [orders, total] = await Promise.all([
      prisma.order.findMany({
        where,
        include: {
          items: true,
          address: true,
          user: { select: { name: true, email: true, phone: true } },
        },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.order.count({ where }),
    ]);

    return NextResponse.json({ orders, total, page, totalPages: Math.ceil(total / limit) });
  } catch (error) {
    console.error('[ORDERS GET]', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    const userId = (session.user as any).id;

    const body = await req.json();
    const { addressId, paymentMethod, couponCode, note, deliveryArea } = body;

    // ─── Fetch cart items and validate ──────────────────────────────────────
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (!cartItems.length) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // ─── Validate stock and recalculate prices on server ────────────────────
    for (const item of cartItems) {
      if (!item.product.isActive) {
        return NextResponse.json({ error: `${item.product.name} is no longer available` }, { status: 400 });
      }
      if (item.product.stock < item.quantity) {
        return NextResponse.json({ error: `Insufficient stock for ${item.product.name}` }, { status: 400 });
      }
    }

    // ─── Recalculate totals (never trust client) ─────────────────────────────
    const subtotal = cartItems.reduce((s, i) => s + i.product.price * i.quantity, 0);

    // ─── Delivery charge ────────────────────────────────────────────────────
    const deliveryConfig = await prisma.deliveryCharge.findUnique({
      where: { area: deliveryArea ?? 'inside_dhaka' },
    });
    let deliveryCharge = deliveryConfig?.charge ?? 60;
    if (deliveryConfig?.freeAbove && subtotal >= deliveryConfig.freeAbove) {
      deliveryCharge = 0;
    }

    // ─── Coupon ─────────────────────────────────────────────────────────────
    let discount = 0;
    let couponId: string | null = null;
    if (couponCode) {
      const coupon = await prisma.coupon.findUnique({ where: { code: couponCode.toUpperCase() } });
      if (coupon && coupon.isActive) {
        if (!coupon.minOrder || subtotal >= coupon.minOrder) {
          if (!coupon.usageLimit || coupon.usedCount < coupon.usageLimit) {
            discount = coupon.type === 'PERCENTAGE'
              ? Math.min((subtotal * coupon.value) / 100, coupon.maxDiscount ?? Infinity)
              : coupon.value;
            couponId = coupon.id;
          }
        }
      }
    }

    const total = subtotal - discount + deliveryCharge;

    // ─── Create order with transaction ──────────────────────────────────────
    const order = await prisma.$transaction(async (tx) => {
      const newOrder = await tx.order.create({
        data: {
          orderNumber: generateOrderNumber(),
          userId,
          addressId: addressId || null,
          paymentMethod: paymentMethod ?? 'COD',
          paymentStatus: paymentMethod === 'COD' ? 'UNPAID' : 'PENDING',
          status: 'PENDING',
          subtotal,
          discount,
          deliveryCharge,
          total,
          couponId,
          note,
          items: {
            create: cartItems.map((item) => ({
              productId: item.productId,
              name:      item.product.name,
              price:     item.product.price,
              quantity:  item.quantity,
              total:     item.product.price * item.quantity,
              image:     JSON.parse(item.product.images || '[]')[0] ?? null,
            })),
          },
        },
        include: { items: true },
      });

      // Update stock
      for (const item of cartItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      // Increment coupon usage
      if (couponId) {
        await tx.coupon.update({
          where: { id: couponId },
          data: { usedCount: { increment: 1 } },
        });
      }

      // Clear cart
      await tx.cartItem.deleteMany({ where: { userId } });

      // Create status history
      await tx.orderStatusHistory.create({
        data: { orderId: newOrder.id, status: 'PENDING', note: 'Order placed successfully' },
      });

      return newOrder;
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error('[ORDERS POST]', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
