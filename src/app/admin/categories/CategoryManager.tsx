'use client';
// src/app/admin/categories/CategoryManager.tsx — Full CRUD category manager
import { useState } from 'react';
import { Plus, Edit2, Trash2, ChevronRight, ChevronDown, ToggleLeft, ToggleRight, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';
import { cn } from '@/lib/utils';

interface Category {
  id: string; name: string; nameBn?: string; slug: string;
  description?: string; image?: string; isActive: boolean;
  sortOrder: number; parentId?: string;
  children?: Category[];
  _count: { products: number };
}

const EMPTY_FORM = { name: '', nameBn: '', slug: '', description: '', isActive: true, sortOrder: 0, parentId: '', seoTitle: '', seoDesc: '' };

export default function CategoryManager({ initialCategories }: { initialCategories: Category[] }) {
  const [categories, setCategories] = useState(initialCategories);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({ ...EMPTY_FORM });
  const [loading, setLoading] = useState(false);
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const toggleExpand = (id: string) => {
    setExpanded(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
  };

  const openCreate = (parentId = '') => {
    setForm({ ...EMPTY_FORM, parentId });
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (cat: Category) => {
    setForm({ name: cat.name, nameBn: cat.nameBn ?? '', slug: cat.slug, description: cat.description ?? '', isActive: cat.isActive, sortOrder: cat.sortOrder, parentId: cat.parentId ?? '', seoTitle: '', seoDesc: '' });
    setEditId(cat.id);
    setShowForm(true);
  };

  const refresh = async () => {
    const res = await fetch('/api/categories?parentOnly=true');
    const data = await res.json();
    setCategories(data.categories ?? []);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url  = editId ? `/api/categories/${editId}` : '/api/categories';
      const method = editId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, parentId: form.parentId || null }),
      });
      const data = await res.json();
      if (!res.ok) { toast.error(data.error); return; }
      toast.success(editId ? 'Category updated!' : 'Category created!');
      setShowForm(false);
      setEditId(null);
      await refresh();
    } finally { setLoading(false); }
  };

  const toggleActive = async (cat: Category) => {
    const res = await fetch(`/api/categories/${cat.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ isActive: !cat.isActive }),
    });
    if (res.ok) { toast.success(cat.isActive ? 'Category deactivated' : 'Category activated'); await refresh(); }
  };

  const deleteCategory = async (cat: Category) => {
    if (!confirm(`Delete "${cat.name}"? Products in this category will be unassigned.`)) return;
    const res = await fetch(`/api/categories/${cat.id}`, { method: 'DELETE' });
    if (res.ok) { toast.success('Category deleted'); await refresh(); }
    else toast.error('Failed to delete');
  };

  const CategoryRow = ({ cat, depth = 0 }: { cat: Category; depth?: number }) => {
    const hasChildren = cat.children && cat.children.length > 0;
    const isExpanded = expanded.has(cat.id);
    return (
      <div>
        <div className={cn(
          'flex items-center gap-3 p-3 rounded-glass hover:bg-white/[0.04] transition-all group',
          depth > 0 && 'ml-6 border-l border-white/[0.06] pl-5'
        )}>
          <button onClick={() => hasChildren && toggleExpand(cat.id)} className={cn('text-g-50/40 w-5', !hasChildren && 'invisible')}>
            {isExpanded ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          </button>

          <div className="flex-1 flex items-center gap-3 min-w-0">
            <div>
              <span className="text-sm font-medium text-white">{cat.name}</span>
              {cat.nameBn && <span className="text-xs text-g-50/50 ml-2">{cat.nameBn}</span>}
            </div>
            <span className="text-xs text-g-50/40 hidden sm:inline">/{cat.slug}</span>
          </div>

          <span className="text-xs text-g-50/50 hidden md:inline">{cat._count.products} products</span>

          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <button onClick={() => openCreate(cat.id)} className="icon-btn text-green-400" title="Add subcategory">
              <Plus className="w-4 h-4" />
            </button>
            <button onClick={() => openEdit(cat)} className="icon-btn text-blue-400" title="Edit">
              <Edit2 className="w-4 h-4" />
            </button>
            <button onClick={() => toggleActive(cat)} className="icon-btn" title="Toggle status">
              {cat.isActive ? <ToggleRight className="w-4 h-4 text-green-400" /> : <ToggleLeft className="w-4 h-4 text-g-50/40" />}
            </button>
            <button onClick={() => deleteCategory(cat)} className="icon-btn text-red-400" title="Delete">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full border',
            cat.isActive ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400')}>
            {cat.isActive ? 'Active' : 'Inactive'}
          </span>
        </div>

        {hasChildren && isExpanded && cat.children!.map(child => (
          <CategoryRow key={child.id} cat={child} depth={depth + 1} />
        ))}
      </div>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Category Management</h1>
          <p className="text-g-50/60 text-sm mt-1">Dynamic categories — changes reflect instantly on the storefront</p>
        </div>
        <button onClick={() => openCreate()} className="btn-accent flex items-center gap-2 text-sm">
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="glass-card-dark w-full max-w-lg p-6 animate-slide-up max-h-[90vh] overflow-y-auto">
            <h2 className="text-lg font-semibold text-white mb-5">{editId ? 'Edit Category' : 'New Category'}</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-g-50/60 mb-1.5 block">Name (English) *</label>
                  <input required value={form.name} onChange={e => setForm(f => ({...f, name: e.target.value}))}
                    placeholder="e.g. Supplements" className="glass-input w-full px-4 py-3 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-g-50/60 mb-1.5 block">Name (Bangla)</label>
                  <input value={form.nameBn} onChange={e => setForm(f => ({...f, nameBn: e.target.value}))}
                    placeholder="e.g. সাপ্লিমেন্ট" className="glass-input w-full px-4 py-3 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Slug</label>
                <input value={form.slug} onChange={e => setForm(f => ({...f, slug: e.target.value}))}
                  placeholder="auto-generated from name" className="glass-input w-full px-4 py-3 text-sm" />
              </div>
              <div>
                <label className="text-xs text-g-50/60 mb-1.5 block">Description</label>
                <textarea value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}
                  rows={2} className="glass-input w-full px-4 py-3 text-sm resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-g-50/60 mb-1.5 block">Sort Order</label>
                  <input type="number" value={form.sortOrder} onChange={e => setForm(f => ({...f, sortOrder: +e.target.value}))}
                    className="glass-input w-full px-4 py-3 text-sm" />
                </div>
                <div>
                  <label className="text-xs text-g-50/60 mb-1.5 block">Status</label>
                  <select value={form.isActive ? 'true' : 'false'} onChange={e => setForm(f => ({...f, isActive: e.target.value === 'true'}))}
                    className="glass-input w-full px-4 py-3 text-sm">
                    <option value="true" className="bg-g-700">Active</option>
                    <option value="false" className="bg-g-700">Inactive</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={loading} className="btn-accent flex-1 flex items-center justify-center gap-2">
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (editId ? 'Update' : 'Create')}
                </button>
                <button type="button" onClick={() => setShowForm(false)} className="btn-glass flex-1">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Category tree */}
      <div className="glass-card divide-y divide-white/[0.04]">
        {categories.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-g-50/40 mb-4">No categories yet</p>
            <button onClick={() => openCreate()} className="btn-accent text-sm">Create First Category</button>
          </div>
        ) : (
          categories.map(cat => <CategoryRow key={cat.id} cat={cat} />)
        )}
      </div>
    </div>
  );
}
