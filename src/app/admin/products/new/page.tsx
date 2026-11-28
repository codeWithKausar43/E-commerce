// src/app/admin/products/new/page.tsx
import ProductForm from '../ProductForm';
import { prisma } from '@/lib/prisma';

export const metadata = { title: 'Add Product' };

export default async function NewProductPage() {
  const [categories, brands] = await Promise.all([
    prisma.category.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    prisma.brand.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
  ]);
  return <ProductForm categories={categories} brands={brands} />;
}
