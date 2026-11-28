// src/app/admin/categories/page.tsx — Category Management
import { prisma } from '@/lib/prisma';
import CategoryManager from './CategoryManager';

export const metadata = { title: 'Categories' };

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    include: {
      children: { include: { _count: { select: { products: true } } } },
      _count: { select: { products: true } },
    },
    where: { parentId: null },
    orderBy: [{ sortOrder: 'asc' }, { name: 'asc' }],
  });
  return <CategoryManager initialCategories={categories as any} />;
}
