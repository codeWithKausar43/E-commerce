// src/app/api/delivery/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';

export async function GET() {
  const charges = await prisma.deliveryCharge.findMany();
  return NextResponse.json({ charges });
}

export async function PUT(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || !['SUPER_ADMIN', 'ADMIN'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const { area, charge, freeAbove } = await req.json();
    const updated = await prisma.deliveryCharge.upsert({
      where: { area },
      update: { charge: parseFloat(charge), freeAbove: freeAbove ? parseFloat(freeAbove) : null },
      create: { area, charge: parseFloat(charge), freeAbove: freeAbove ? parseFloat(freeAbove) : null },
    });
    return NextResponse.json({ updated });
  } catch (error) {
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
