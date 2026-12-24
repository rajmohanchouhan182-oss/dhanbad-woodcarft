import { LayoutGrid, Menu, Search, ShoppingBag, X } from 'lucide-react';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND, RouteId } from '../data/brand';
import { CATEGORY_OVERVIEWS, Category } from '../data/products';

interface HeaderProps {
  currentRoute: RouteId;
  activeCategory: 'All' | Category;
  searchQuery: string;
  cartCount: number;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onNavigate: (route: RouteId) => void;
  onSelectTopCategory: (category: 'All' | Category) => void;
  onOpenCart: () => void;
}

const DESKTOP_NAV: { id: RouteId; label: string }[] = [
  { id: 'materials', label: 'Wood & Materials' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Book / Contact' },
];

const MOBILE_NAV: { id: RouteId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'shop', label: 'All 55 Designs (Shop)' },
  { id: 'materials', label: 'Wood & Materials' },
  { id: 'custom', label: 'Custom Studio' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Book / Contact' },
];

export function Header({
  currentRoute,
  activeCategory,
  searchQuery,
  cartCount,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onSelectTopCategory,
  onOpenCart,
}: HeaderProps) {
  const { products } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (route: RouteId) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Row 1: Main Top Header Bar (Logo, Search Bar, About Us, Book / Contact, Cart) */}
      <div className="border-b border-cream-border bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 sm:gap-6 px-4 sm:px-6 lg:px-8">
          {/* Logo & Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="flex items-center gap-2.5 shrink-0 text-walnut transition-colors hover:text-teak"
          >
            <img
              src="/assets/aistudio/dw_e29efd09.png"
              alt="Dhanbad Woodcraft logo"
              loading="eager"
              decoding="async"
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain shrink-0 rounded-md [image-rendering:auto]"
            />
            <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight whitespace-nowrap">
              {BRAND.name}
            </span>
          </a>

          {/* Working Storefront Search Bar (Desktop & Tablet) */}
          <form
            onSubmit={handleSearchFormSubmit}
            role="search"
            aria-label="Search solid wood furniture"
            className="hidden md:flex flex-1 max-w-md items-center"
          >
            <div className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-walnut-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search beds, sofas, mandirs, teak doors..."
                aria-label="Search solid wood furniture"
                className="w-full rounded-l-lg border border-r-0 border-cream-border bg-cream-surface/70 pl-9 pr-3 py-2 text-xs sm:text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:bg-cream focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-r-lg border border-teak bg-teak px-3.5 py-2 text-xs sm:text-sm font-semibold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          {/* Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-walnut-soft"
          >
            {DESKTOP_NAV.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-walnut font-semibold'
                      : 'text-walnut-muted hover:text-walnut'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-teak"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Cart Action + Mobile Menu Button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="inline-flex items-center gap-2 rounded-lg bg-walnut px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-semibold text-cream transition-colors hover:bg-walnut-soft whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4 text-amber" aria-hidden="true" />
              <span>Cart</span>
              <span className="tabular-nums text-amber-soft">({cartCount})</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-cream-border p-2 text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Amazon-Style Top Category Navigation Strip in Deep Walnut (#3E2723) with Crisp 128px Mini-Thumbnails */}
      <div className="bg-walnut text-cream border-b border-walnut-soft">
        <nav
          aria-label="Furniture categories"
          className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8"
        >
          <div className="flex items-center gap-1.5 overflow-x-auto py-2 no-scrollbar">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectTopCategory('All');
              }}
              aria-current={currentRoute === 'shop' && activeCategory === 'All' ? 'true' : undefined}
              className={`group flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                currentRoute === 'shop' && activeCategory === 'All'
                  ? 'bg-teak text-cream font-semibold'
                  : 'text-cream/90 hover:bg-walnut-soft hover:text-cream'
              }`}
            >
              <span className="flex w-8 h-8 items-center justify-center rounded-md shrink-0 border border-cream/25 bg-walnut-soft/80">
                <LayoutGrid className="h-4 w-4 text-amber-soft" aria-hidden="true" />
              </span>
              <span className="tabular-nums">All ({products.length})</span>
            </button>

            {CATEGORY_OVERVIEWS.map((meta) => {
              const isSelected = activeCategory === meta.category;
              return (
                <button
                  key={meta.category}
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSelectTopCategory(meta.category);
                  }}
                  className={`group flex items-center gap-2 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-teak text-cream font-semibold'
                      : 'text-cream/90 hover:bg-walnut-soft hover:text-cream'
                  }`}
                >
                  <img
                    src={meta.thumbnailUrl}
                    alt={meta.category}
                    width={32}
                    height={32}
                    loading="eager"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fallbackApplied !== '1') {
                        img.dataset.fallbackApplied = '1';
                        img.src = meta.imageUrl;
                      }
                    }}
                    className="w-8 h-8 rounded-md object-cover shrink-0 border border-cream/25 [image-rendering:auto]"
                  />
                  <span>{meta.category}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>

      {/* Mobile Slide-Down Search & Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-cream-border bg-cream px-4 py-4 space-y-3">
          <form onSubmit={handleSearchFormSubmit} role="search" className="flex md:hidden">
            <div className="relative flex w-full items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-walnut-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search beds, sofas, mandirs..."
                aria-label="Search solid wood furniture"
                className="w-full rounded-l-lg border border-r-0 border-cream-border bg-cream-surface/70 pl-9 pr-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:bg-cream focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-r-lg border border-teak bg-teak px-3.5 py-2 text-sm font-semibold text-cream whitespace-nowrap cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>

          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {MOBILE_NAV.map((item) => {
              const isActive = currentRoute === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-cream-surface text-walnut font-semibold'
                      : 'text-walnut-soft hover:bg-cream-surface/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-2 pt-3 border-t border-cream-border flex flex-wrap gap-x-4 gap-y-2 px-3 text-xs text-walnut-muted">
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('privacy');
                }}
                className="hover:text-teak"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('terms');
                }}
                className="hover:text-teak"
              >
                Terms & Conditions
              </a>
              <a
                href="#returns"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('returns');
                }}
                className="hover:text-teak"
              >
                Returns & Warranty
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
