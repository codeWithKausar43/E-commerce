// src/app/api/products/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { auth } from '@/lib/auth';
import { slugify } from '@/lib/utils';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const page       = parseInt(searchParams.get('page') ?? '1');
    const limit      = parseInt(searchParams.get('limit') ?? '12');
    const search     = searchParams.get('search') ?? '';
    const categoryId = searchParams.get('categoryId');
    const categorySlug = searchParams.get('category');
    const brandId    = searchParams.get('brandId');
    const featured   = searchParams.get('featured');
    const isNew      = searchParams.get('new');
    const minPrice   = parseFloat(searchParams.get('minPrice') ?? '0');
    const maxPrice   = parseFloat(searchParams.get('maxPrice') ?? '999999');
    const sortBy     = searchParams.get('sortBy') ?? 'createdAt';
    const sortOrder  = searchParams.get('sortOrder') ?? 'desc';

    const where: any = { isActive: true };

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { description: { contains: search } },
        { tags: { contains: search } },
      ];
    }
    if (categoryId) where.categoryId = categoryId;
    if (categorySlug) {
      const cat = await prisma.category.findUnique({ where: { slug: categorySlug } });
      if (cat) where.categoryId = cat.id;
    }
    if (brandId) where.brandId = brandId;
    if (featured === 'true') where.isFeatured = true;
    if (isNew === 'true') where.isNew = true;
    where.price = { gte: minPrice, lte: maxPrice };

    const orderBy: any = {};
    if (sortBy === 'price') orderBy.price = sortOrder;
    else if (sortBy === 'name') orderBy.name = sortOrder;
    else orderBy.createdAt = sortOrder;

    const [products, total] = await Promise.all([
      prisma.product.findMany({
        where,
        include: {
          category: { select: { id: true, name: true, slug: true } },
          brand:    { select: { id: true, name: true } },
          reviews:  { where: { isApproved: true }, select: { rating: true } },
        },
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
      }),
      prisma.product.count({ where }),
    ]);

    const productsWithRating = products.map((p) => ({
      ...p,
      avgRating: p.reviews.length
        ? p.reviews.reduce((s, r) => s + r.rating, 0) / p.reviews.length
        : 0,
      reviewCount: p.reviews.length,
    }));

    return NextResponse.json({
      products: productsWithRating,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    });
  } catch (error) {
    console.error('[PRODUCTS GET]', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await auth();
    if (!session || !['SUPER_ADMIN', 'ADMIN'].includes((session.user as any).role)) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    if (!body.name || !body.price) {
      return NextResponse.json({ error: 'Name and price are required' }, { status: 400 });
    }

    const slug = body.slug || slugify(body.name);
    const existing = await prisma.product.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json({ error: 'Product with this slug already exists' }, { status: 400 });
    }

    const product = await prisma.product.create({
      data: {
        ...body,
        slug,
        images: body.images ? JSON.stringify(body.images) : '[]',
        isActive: body.isActive ?? true,
      },
    });

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error('[PRODUCTS POST]', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
