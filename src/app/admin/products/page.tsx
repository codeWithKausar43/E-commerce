// src/app/admin/products/page.tsx
import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { formatPrice, parseImages, getImageUrl } from '@/lib/utils';
import { Plus, Edit2, Package } from 'lucide-react';
import ProductActions from './ProductActions';

export const metadata = { title: 'Products' };

export default async function AdminProductsPage({ searchParams }: { searchParams: { page?: string; search?: string } }) {
  const page  = parseInt(searchParams.page ?? '1');
  const search = searchParams.search ?? '';
  const limit = 15;

  const where: any = { isActive: true };
  if (search) where.OR = [{ name: { contains: search } }, { sku: { contains: search } }];

  const [products, total] = await Promise.all([
    prisma.product.findMany({
      where,
      include: { category: { select: { name: true } }, brand: { select: { name: true } } },
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * limit,
      take: limit,
    }),
    prisma.product.count({ where }),
  ]);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Products</h1>
          <p className="text-g-50/60 text-sm mt-1">{total} total products</p>
        </div>
        <Link href="/admin/products/new" className="btn-accent flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Product
        </Link>
      </div>

      {/* Search */}
      <form className="flex gap-3">
        <input name="search" defaultValue={search} placeholder="Search by name or SKU..."
          className="glass-input flex-1 px-4 py-3 text-sm max-w-sm" />
        <button type="submit" className="btn-glass text-sm px-5">Search</button>
      </form>

      {/* Table */}
      <div className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                {['Product', 'Category', 'Price', 'Stock', 'Status', 'Actions'].map(h => (
                  <th key={h} className="text-left text-xs font-semibold text-g-50/50 uppercase tracking-wider px-4 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.04]">
              {products.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-16 text-g-50/50">No products found</td></tr>
              ) : products.map(p => {
                const images = parseImages(p.images);
                return (
                  <tr key={p.id} className="hover:bg-white/[0.02] transition-colors group">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-g-600 overflow-hidden flex-shrink-0">
                          <img src={getImageUrl(images[0])} alt={p.name} className="w-full h-full object-cover"
                            onError={(e) => { (e.target as any).src = '/placeholder-product.jpg'; }} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{p.name}</p>
                          <p className="text-xs text-g-50/40">{p.sku ?? '—'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-g-50/70">{p.category?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      <div>
                        <span className="text-sm font-semibold text-white">{formatPrice(p.price)}</span>
                        {p.comparePrice && <span className="text-xs text-g-50/40 line-through ml-1.5">{formatPrice(p.comparePrice)}</span>}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-sm font-semibold ${p.stock === 0 ? 'text-red-400' : p.stock <= 5 ? 'text-orange-400' : 'text-white'}`}>
                        {p.stock}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${p.isActive ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                        {p.isActive ? 'Active' : 'Inactive'}
                      </span>
                      {p.isFeatured && <span className="ml-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-yellow-500/10 border-yellow-500/20 text-yellow-400">Featured</span>}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/products/${p.id}/edit`} className="icon-btn text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Edit2 className="w-4 h-4" />
                        </Link>
                        <ProductActions productId={p.id} slug={p.slug} />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {total > limit && (
          <div className="flex items-center justify-between p-4 border-t border-white/[0.06]">
            <p className="text-xs text-g-50/50">Showing {(page-1)*limit+1}–{Math.min(page*limit, total)} of {total}</p>
            <div className="flex gap-2">
              {page > 1 && <Link href={`?page=${page-1}&search=${search}`} className="btn-glass text-xs py-1.5 px-4">← Prev</Link>}
              {page < Math.ceil(total/limit) && <Link href={`?page=${page+1}&search=${search}`} className="btn-glass text-xs py-1.5 px-4">Next →</Link>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
