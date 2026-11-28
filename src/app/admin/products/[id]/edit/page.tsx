import { prisma } from '@/lib/prisma';
import { notFound } from 'next/navigation';
import ProductForm from '../../ProductForm';

export const metadata = { title: 'Edit Product' };

export default async function EditProductPage({ params }: { params: { id: string } }) {
  const [product, categories, brands] = await Promise.all([
    prisma.product.findUnique({ where: { id: params.id } }),
    prisma.category.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
    prisma.brand.findMany({ where: { isActive: true }, orderBy: { name: 'asc' } }),
  ]);

  if (!product) notFound();

  return <ProductForm categories={categories} brands={brands} product={product} />;
}
