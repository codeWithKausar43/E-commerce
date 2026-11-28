// src/components/layout/Navbar.tsx — Glass Navbar (Hydration-Safe)
'use client';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { useSession, signOut } from 'next-auth/react';
import { useCartStore } from '@/store/cart';
import { ShoppingCart, Search, User, Menu, X, Heart, ChevronDown, Leaf } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import CartDrawer from '@/components/cart/CartDrawer';

interface Category {
  id: string;
  name: string;
  slug: string;
  children?: Category[];
}

export default function Navbar() {
  const { data: session } = useSession();
  const { itemCount, openCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const router = useRouter();
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const count = mounted ? itemCount() : 0;

  // Fetch categories dynamically from DB
  useEffect(() => {
    fetch('/api/categories?parentOnly=true&isActive=true')
      .then((r) => r.json())
      .then((d) => setCategories(d.categories ?? []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-g-900/90 backdrop-blur-glass border-b border-white/[0.08] shadow-glass'
            : 'bg-transparent'
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center shadow-accent group-hover:shadow-accent-lg transition-all">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg md:text-xl text-white group-hover:text-g-100 transition-colors">
                Veda<span className="text-gradient">Wellness</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              <Link href="/" className="nav-link">
                Home
              </Link>
              <div className="relative group">
                <button className="nav-link flex items-center gap-1">
                  Products <ChevronDown className="w-3.5 h-3.5" />
                </button>
                <div className="absolute top-full left-0 mt-2 w-56 glass-card-dark opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 py-2">
                  <Link href="/products" className="dropdown-item">
                    All Products
                  </Link>
                  {categories.map((cat) => (
                    <Link key={cat.id} href={`/products?category=${cat.slug}`} className="dropdown-item">
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
              <Link href="/products?featured=true" className="nav-link">
                Featured
              </Link>
              <Link href="/about" className="nav-link">
                About
              </Link>
              <Link href="/contact" className="nav-link">
                Contact
              </Link>
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Search */}
              <button
                onClick={() => {
                  setSearchOpen(true);
                  setTimeout(() => searchRef.current?.focus(), 100);
                }}
                className="icon-btn"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>

              {/* Wishlist */}
              <Link href="/wishlist" className="icon-btn hidden sm:flex" aria-label="Wishlist">
                <Heart className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <button onClick={openCart} className="icon-btn relative" aria-label="Cart">
                <ShoppingCart className="w-5 h-5" />
                {count > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-xs font-bold rounded-full flex items-center justify-center animate-fade-in">
                    {count > 9 ? '9+' : count}
                  </span>
                )}
              </button>

              {/* User */}
              {mounted && session ? (
                <div className="relative">
                  <button onClick={() => setUserMenu(!userMenu)} className="icon-btn">
                    <User className="w-5 h-5" />
                  </button>
                  {userMenu && (
                    <div className="absolute top-full right-0 mt-2 w-52 glass-card-dark py-2 z-50 animate-slide-down">
                      <div className="px-4 py-2 border-b border-white/[0.08]">
                        <p className="text-sm font-medium text-white truncate">{session.user?.name}</p>
                        <p className="text-xs text-g-50/50 truncate">{session.user?.email}</p>
                      </div>
                      <Link href="/account" className="dropdown-item" onClick={() => setUserMenu(false)}>
                        My Account
                      </Link>
                      <Link href="/account/orders" className="dropdown-item" onClick={() => setUserMenu(false)}>
                        My Orders
                      </Link>
                      {['SUPER_ADMIN', 'ADMIN'].includes((session.user as any)?.role) && (
                        <Link
                          href="/admin"
                          className="dropdown-item text-accent-glow"
                          onClick={() => setUserMenu(false)}
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <hr className="border-white/[0.06] my-1" />
                      <button
                        onClick={() => {
                          signOut({ callbackUrl: '/' });
                          setUserMenu(false);
                        }}
                        className="dropdown-item w-full text-left text-red-400 hover:text-red-300"
                      >
                        Sign Out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link href="/login" className="hidden sm:flex btn-glass text-sm py-2 px-4">
                  Sign In
                </Link>
              )}

              {/* Mobile menu */}
              <button className="lg:hidden icon-btn" onClick={() => setMobileOpen(!mobileOpen)}>
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="lg:hidden glass-card-dark border-t border-white/[0.06] animate-slide-down">
            <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
              <Link href="/" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
                Home
              </Link>
              <Link href="/products" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
                All Products
              </Link>
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products?category=${cat.slug}`}
                  className="mobile-nav-item pl-6 text-g-50/70"
                  onClick={() => setMobileOpen(false)}
                >
                  {cat.name}
                </Link>
              ))}
              <Link href="/about" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
                About
              </Link>
              <Link href="/contact" className="mobile-nav-item" onClick={() => setMobileOpen(false)}>
                Contact
              </Link>
              {mounted && !session && (
                <Link
                  href="/login"
                  className="btn-accent text-center mt-2"
                  onClick={() => setMobileOpen(false)}
                >
                  Sign In
                </Link>
              )}
            </nav>
          </div>
        )}

        {/* Search Overlay */}
        {searchOpen && (
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-start justify-center pt-24 px-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSearchOpen(false);
            }}
          >
            <div className="glass-card-dark w-full max-w-2xl p-4 animate-slide-down">
              <form onSubmit={handleSearch} className="flex gap-3">
                <input
                  ref={searchRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products, herbs, brands..."
                  className="glass-input flex-1 px-5 py-4 text-base"
                />
                <button type="submit" className="btn-accent px-6">
                  <Search className="w-5 h-5" />
                </button>
                <button type="button" onClick={() => setSearchOpen(false)} className="btn-glass px-4">
                  <X className="w-5 h-5" />
                </button>
              </form>
            </div>
          </div>
        )}
      </header>

      {/* Cart Drawer */}
      <CartDrawer />

      <style jsx global>{`
        .nav-link {
          @apply px-3 py-2 text-sm font-medium text-g-50/80 hover:text-white rounded-lg hover:bg-white/5 transition-all;
        }
        .icon-btn {
          @apply w-10 h-10 flex items-center justify-center rounded-xl text-g-50/70 hover:text-white hover:bg-white/8 transition-all;
        }
        .dropdown-item {
          @apply block px-4 py-2.5 text-sm text-g-50/80 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer;
        }
        .mobile-nav-item {
          @apply block px-4 py-3 text-base font-medium text-g-50/80 hover:text-white hover:bg-white/[0.05] rounded-xl transition-all;
        }
      `}</style>
    </>
  );
}
