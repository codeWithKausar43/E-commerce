// src/app/(store)/products/page.tsx — Products listing with Suspense
'use client';
import { useState, useEffect, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/products/ProductCard';
import { Search, SlidersHorizontal, ChevronDown, X, Loader2 } from 'lucide-react';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice?: number | null;
  images: string;
  stock: number;
  isFeatured?: boolean;
  isNew?: boolean;
  avgRating?: number;
  reviewCount?: number;
  category?: { name: string } | null;
  shortDesc?: string | null;
}
interface Category {
  id: string;
  name: string;
  slug: string;
}

const SORT_OPTIONS = [
  { label: 'Newest', value: 'createdAt-desc' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name A-Z', value: 'name-asc' },
];

function ProductsContent() {
  const searchParams = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);

  const [filters, setFilters] = useState({
    search: searchParams.get('search') ?? '',
    category: searchParams.get('category') ?? '',
    featured: searchParams.get('featured') ?? '',
    minPrice: '',
    maxPrice: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });

  useEffect(() => {
    fetch('/api/categories?parentOnly=true&isActive=true')
      .then((r) => r.json())
      .then((d) => setCategories(d.categories ?? []));
  }, []);

  const fetchProducts = useCallback(
    async (p = 1) => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        params.set('page', String(p));
        params.set('limit', '12');
        if (filters.search) params.set('search', filters.search);
        if (filters.category) params.set('category', filters.category);
        if (filters.featured) params.set('featured', filters.featured);
        if (filters.minPrice) params.set('minPrice', filters.minPrice);
        if (filters.maxPrice) params.set('maxPrice', filters.maxPrice);
        params.set('sortBy', filters.sortBy);
        params.set('sortOrder', filters.sortOrder);

        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        setProducts(data.products ?? []);
        setTotal(data.total ?? 0);
      } finally {
        setLoading(false);
      }
    },
    [filters]
  );

  useEffect(() => {
    setPage(1);
    fetchProducts(1);
  }, [filters, fetchProducts]);

  useEffect(() => {
    if (page > 1) fetchProducts(page);
  }, [page, fetchProducts]);

  const handleSort = (val: string) => {
    const [sortBy, sortOrder] = val.split('-');
    setFilters((f) => ({ ...f, sortBy, sortOrder }));
  };

  const clearFilters = () =>
    setFilters((f) => ({
      ...f,
      category: '',
      featured: '',
      minPrice: '',
      maxPrice: '',
      search: '',
    }));

  return (
    <>
      {/* Search + Sort bar */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex-1 min-w-48 glass-input flex items-center gap-2 px-4 py-3">
          <Search className="w-4 h-4 text-g-50/40 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            value={filters.search}
            onChange={(e) => setFilters((f) => ({ ...f, search: e.target.value }))}
            className="bg-transparent border-none outline-none text-sm text-white placeholder-g-50/40 w-full"
          />
        </div>
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className="btn-glass flex items-center gap-2 text-sm flex-shrink-0"
        >
          <SlidersHorizontal className="w-4 h-4" /> Filters
        </button>
        <div className="relative">
          <select
            onChange={(e) => handleSort(e.target.value)}
            className="glass-input px-4 py-3 text-sm appearance-none pr-9 cursor-pointer"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value} className="bg-g-700">
                {o.label}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-g-50/50" />
        </div>
      </div>

      {/* Filter panel */}
      {filterOpen && (
        <div className="glass-card p-5 mb-6 animate-slide-down">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="text-xs text-g-50/60 font-medium mb-2 block">Category</label>
              <select
                value={filters.category}
                onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
                className="glass-input w-full px-3 py-2.5 text-sm"
              >
                <option value="" className="bg-g-700">
                  All Categories
                </option>
                {categories.map((c) => (
                  <option key={c.id} value={c.slug} className="bg-g-700">
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-g-50/60 font-medium mb-2 block">Min Price (₹)</label>
              <input
                type="number"
                placeholder="0"
                value={filters.minPrice}
                onChange={(e) => setFilters((f) => ({ ...f, minPrice: e.target.value }))}
                className="glass-input w-full px-3 py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-xs text-g-50/60 font-medium mb-2 block">Max Price (₹)</label>
              <input
                type="number"
                placeholder="99999"
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: e.target.value }))}
                className="glass-input w-full px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="text-xs text-g-50/60 font-medium mb-2 block">Type</label>
              <select
                value={filters.featured}
                onChange={(e) => setFilters((f) => ({ ...f, featured: e.target.value }))}
                className="glass-input w-full px-3 py-2.5 text-sm"
              >
                <option value="" className="bg-g-700">
                  All
                </option>
                <option value="true" className="bg-g-700">
                  Featured
                </option>
              </select>
            </div>
          </div>
          <button
            onClick={clearFilters}
            className="mt-4 flex items-center gap-1.5 text-xs text-g-50/50 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" /> Clear all filters
          </button>
        </div>
      )}

      {/* Active filter chips */}
      {(filters.category || filters.featured) && (
        <div className="flex flex-wrap gap-2 mb-5">
          {filters.category && (
            <span className="glass-badge flex items-center gap-1.5">
              {categories.find((c) => c.slug === filters.category)?.name}
              <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters((f) => ({ ...f, category: '' }))} />
            </span>
          )}
          {filters.featured && (
            <span className="glass-badge flex items-center gap-1.5">
              Featured <X className="w-3 h-3 cursor-pointer" onClick={() => setFilters((f) => ({ ...f, featured: '' }))} />
            </span>
          )}
        </div>
      )}

      {/* Results count */}
      <p className="text-g-50/50 text-sm mb-6">
        {loading ? 'Loading...' : `Showing ${products.length} of ${total} products`}
      </p>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-accent-glow" />
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-4xl mb-4">🌿</p>
          <p className="text-white font-medium mb-2">No products found</p>
          <p className="text-g-50/50 text-sm mb-6">Try adjusting your filters or search term</p>
          <button onClick={clearFilters} className="btn-accent">
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {total > 12 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="btn-glass text-sm px-4 py-2 disabled:opacity-40"
              >
                ← Prev
              </button>
              <span className="glass-badge px-4 py-1.5">
                Page {page} of {Math.ceil(total / 12)}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page >= Math.ceil(total / 12)}
                className="btn-glass text-sm px-4 py-2 disabled:opacity-40"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </>
  );
}

export default function ProductsPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
      <div className="mb-8">
        <h1 className="section-title mb-2">All Products</h1>
        <p className="section-subtitle">Discover our complete range of Ayurvedic wellness products</p>
      </div>

      <Suspense fallback={<div className="text-center py-20 text-g-50/50">Loading products...</div>}>
        <ProductsContent />
      </Suspense>
    </div>
  );
}
