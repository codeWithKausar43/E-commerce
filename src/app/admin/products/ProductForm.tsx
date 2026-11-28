'use client';
// src/app/admin/products/ProductForm.tsx — Full product form
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { Loader2, Upload, X, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { slugify } from '@/lib/utils';

interface Category { id: string; name: string; }
interface Brand    { id: string; name: string; }

export default function ProductForm({
  categories, brands, product,
}: { categories: Category[]; brands: Brand[]; product?: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>(product ? JSON.parse(product.images || '[]') : []);
  const [uploadingImg, setUploadingImg] = useState(false);

  const [form, setForm] = useState({
    name:         product?.name ?? '',
    slug:         product?.slug ?? '',
    description:  product?.description ?? '',
    shortDesc:    product?.shortDesc ?? '',
    sku:          product?.sku ?? '',
    price:        product?.price ?? '',
    comparePrice: product?.comparePrice ?? '',
    costPrice:    product?.costPrice ?? '',
    stock:        product?.stock ?? 0,
    lowStockAlert:product?.lowStockAlert ?? 5,
    weight:       product?.weight ?? '',
    isActive:     product?.isActive ?? true,
    isFeatured:   product?.isFeatured ?? false,
    isNew:        product?.isNew ?? false,
    tags:         product?.tags ?? '',
    categoryId:   product?.categoryId ?? '',
    brandId:      product?.brandId ?? '',
    seoTitle:     product?.seoTitle ?? '',
    seoDesc:      product?.seoDesc ?? '',
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImg(true);
    try {
      const fd = new FormData();
      fd.append('file', file);
      fd.append('folder', 'products');
      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();
      if (res.ok) setImages(prev => [...prev, data.url]);
      else toast.error(data.error);
    } finally { setUploadingImg(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.price) { toast.error('Price is required'); return; }
    setLoading(true);
    try {
      const payload = {
        ...form,
        price: parseFloat(String(form.price)),
        comparePrice: form.comparePrice ? parseFloat(String(form.comparePrice)) : null,
        costPrice: form.costPrice ? parseFloat(String(form.costPrice)) : null,
        stock: parseInt(String(form.stock)),
        images,
        slug: form.slug || slugify(form.name),
      };

      const url    = product ? `/api/products/${product.slug}` : '/api/products';
      const method = product ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error ?? 'Failed'); return; }
      toast.success(product ? 'Product updated!' : 'Product created!');
      router.push('/admin/products');
    } finally { setLoading(false); }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <Link href="/admin/products" className="icon-btn"><ArrowLeft className="w-5 h-5" /></Link>
        <div>
          <h1 className="text-2xl font-bold text-white">{product ? 'Edit Product' : 'Add Product'}</h1>
          <p className="text-g-50/60 text-sm mt-0.5">{product ? 'Update product information' : 'Fill in the product details below'}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-6">
        {/* Main column */}
        <div className="lg:col-span-2 space-y-5">
          {/* Basic info */}
          <div className="glass-card p-6 space-y-4">
            <h2 className="font-semibold text-white">Basic Information</h2>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Product Name *</label>
              <input required value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: f.slug || slugify(e.target.value) }))}
                placeholder="Ashwagandha Capsules" className="glass-input w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">URL Slug</label>
              <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                placeholder="ashwagandha-capsules" className="glass-input w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Short Description</label>
              <input value={form.shortDesc} onChange={e => setForm(f => ({ ...f, shortDesc: e.target.value }))}
                placeholder="Brief product summary" className="glass-input w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Full Description</label>
              <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                rows={5} placeholder="Detailed product description..."
                className="glass-input w-full px-4 py-3 text-sm resize-none" />
            </div>
          </div>

          {/* Pricing */}
          <div className="glass-card p-6 space-y-4">
            <h2 className="font-semibold text-white">Pricing & Stock</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Selling Price (₹) *</label>
                <input required type="number" step="0.01" value={form.price}
                  onChange={e => setForm(f => ({ ...f, price: e.target.value }))}
                  className="glass-input w-full px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Compare Price (₹)</label>
                <input type="number" step="0.01" value={form.comparePrice}
                  onChange={e => setForm(f => ({ ...f, comparePrice: e.target.value }))}
                  placeholder="Original price" className="glass-input w-full px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Cost Price (₹)</label>
                <input type="number" step="0.01" value={form.costPrice}
                  onChange={e => setForm(f => ({ ...f, costPrice: e.target.value }))}
                  className="glass-input w-full px-4 py-3 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Stock Quantity</label>
                <input type="number" value={form.stock}
                  onChange={e => setForm(f => ({ ...f, stock: +e.target.value }))}
                  className="glass-input w-full px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Low Stock Alert At</label>
                <input type="number" value={form.lowStockAlert}
                  onChange={e => setForm(f => ({ ...f, lowStockAlert: +e.target.value }))}
                  className="glass-input w-full px-4 py-3 text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">SKU</label>
                <input value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))}
                  placeholder="VW-ASH-001" className="glass-input w-full px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Weight (g)</label>
                <input type="number" value={form.weight} onChange={e => setForm(f => ({ ...f, weight: e.target.value }))}
                  className="glass-input w-full px-4 py-3 text-sm" />
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="glass-card p-6 space-y-4">
            <h2 className="font-semibold text-white">Product Images</h2>
            <div className="flex flex-wrap gap-3">
              {images.map((img, i) => (
                <div key={i} className="relative w-24 h-24 rounded-glass overflow-hidden border border-white/[0.08]">
                  <img src={img} alt="" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                    className="absolute top-1 right-1 w-6 h-6 bg-black/60 rounded-full flex items-center justify-center hover:bg-red-500/80 transition-all">
                    <X className="w-3 h-3 text-white" />
                  </button>
                </div>
              ))}
              <label className="w-24 h-24 glass-card-sm flex flex-col items-center justify-center cursor-pointer hover:border-accent-glow/50 transition-all border-dashed">
                {uploadingImg ? <Loader2 className="w-5 h-5 animate-spin text-accent-glow" /> : (
                  <>
                    <Upload className="w-5 h-5 text-g-50/50 mb-1" />
                    <span className="text-xs text-g-50/40">Upload</span>
                  </>
                )}
                <input type="file" accept="image/*" onChange={handleImageUpload} className="sr-only" disabled={uploadingImg} />
              </label>
            </div>
          </div>
        </div>

        {/* Sidebar column */}
        <div className="space-y-5">
          {/* Status */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-white">Status & Visibility</h2>
            {[
              { key: 'isActive', label: 'Active (visible in store)' },
              { key: 'isFeatured', label: 'Featured product' },
              { key: 'isNew', label: 'Mark as New arrival' },
            ].map(({ key, label }) => (
              <label key={key} className="flex items-center gap-3 cursor-pointer">
                <div className={`w-10 h-5 rounded-full transition-all relative ${(form as any)[key] ? 'bg-accent' : 'bg-g-500'}`}
                  onClick={() => setForm(f => ({ ...f, [key]: !(f as any)[key] }))}>
                  <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all ${(form as any)[key] ? 'left-5' : 'left-0.5'}`} />
                </div>
                <span className="text-sm text-g-50/80">{label}</span>
              </label>
            ))}
          </div>

          {/* Organization */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-white">Organization</h2>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Category</label>
              <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))}
                className="glass-input w-full px-4 py-3 text-sm">
                <option value="" className="bg-g-700">— Select Category —</option>
                {categories.map(c => <option key={c.id} value={c.id} className="bg-g-700">{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Brand</label>
              <select value={form.brandId} onChange={e => setForm(f => ({ ...f, brandId: e.target.value }))}
                className="glass-input w-full px-4 py-3 text-sm">
                <option value="" className="bg-g-700">— Select Brand —</option>
                {brands.map(b => <option key={b.id} value={b.id} className="bg-g-700">{b.name}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">Tags (comma-separated)</label>
              <input value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))}
                placeholder="ayurveda, stress, immunity" className="glass-input w-full px-4 py-3 text-sm" />
            </div>
          </div>

          {/* SEO */}
          <div className="glass-card p-5 space-y-4">
            <h2 className="font-semibold text-white">SEO</h2>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">SEO Title</label>
              <input value={form.seoTitle} onChange={e => setForm(f => ({ ...f, seoTitle: e.target.value }))}
                className="glass-input w-full px-4 py-3 text-sm" />
            </div>
            <div>
              <label className="text-xs text-g-50/60 mb-1.5 block">SEO Description</label>
              <textarea value={form.seoDesc} onChange={e => setForm(f => ({ ...f, seoDesc: e.target.value }))}
                rows={2} className="glass-input w-full px-4 py-3 text-sm resize-none" />
            </div>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="btn-accent w-full py-4 text-base flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (product ? 'Update Product' : 'Create Product')}
          </button>
        </div>
      </form>
    </div>
  );
}
