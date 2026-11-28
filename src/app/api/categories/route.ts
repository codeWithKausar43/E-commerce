// src/app/api/categories/route.ts — GET all categories, POST create
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { slugify } from '@/lib/utils';
import { z } from 'zod';

export const dynamic = 'force-dynamic';

const CategorySchema = z.object({
  name:        z.string().min(1),
  nameBn:      z.string().optional(),
  slug:        z.string().optional(),
  description: z.string().optional(),
  image:       z.string().optional(),
  parentId:    z.string().optional().nullable(),
  isActive:    z.boolean().optional(),
  sortOrder:   z.number().optional(),
  seoTitle:    z.string().optional(),
  seoDesc:     z.string().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const parentOnly = searchParams.get('parentOnly') === 'true';
    const isActive   = searchParams.get('isActive');

    const where: any = {};
    if (parentOnly) where.parentId = null;
    if (isActive === 'true') where.isActive = true;

    const categories = await prisma.category.findMany({
      where,
      include: {
        children: { where: isActive === 'true' ? { isActive: true } : {} },
        _count: { select: { products: true } },
      },
      orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
    });

    return NextResponse.json({ categories });
  } catch (error) {
    console.error('[CATEGORIES GET]', error);
    return NextResponse.json({ error: 'Failed to fetch categories' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || !['SUPER_ADMIN', 'ADMIN'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const result = CategorySchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json({ error: result.error.errors[0].message }, { status: 400 });
    }

    const data = result.data;
    const slug = data.slug || slugify(data.name);

    const existing = await prisma.category.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: 'Slug already exists' }, { status: 400 });
    }

    const category = await prisma.category.create({
      data: { ...data, slug, isActive: data.isActive ?? true },
    });

    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error('[CATEGORIES POST]', error);
    return NextResponse.json({ error: 'Failed to create category' }, { status: 500 });
  }
}
