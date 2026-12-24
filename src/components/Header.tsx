import { LayoutGrid, Menu, Phone, Search, ShoppingBag, X } from 'lucide-react';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND, RouteId } from '../data/brand';
import { CATEGORY_OVERVIEWS, Category } from '../data/products';

export type TopNavTarget = 'home' | 'about' | 'catalog' | 'contact';

interface HeaderProps {
  currentRoute: RouteId;
  activeCategory: 'All' | Category;
  searchQuery: string;
  cartCount: number;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (value: string) => void;
  onNavigate: (route: RouteId) => void;
  onTopNavSelect: (target: TopNavTarget) => void;
  onSelectTopCategory: (category: 'All' | Category) => void;
  onOpenCart: () => void;
}

const CENTER_NAV: { id: TopNavTarget; label: string; href: string }[] = [
  { id: 'home', label: 'HOME', href: '#home' },
  { id: 'about', label: 'ABOUT US', href: '#about' },
  { id: 'catalog', label: 'CATALOG', href: '#catalog-section' },
  { id: 'contact', label: 'CONTACT US', href: '#contact' },
];

const MOBILE_SECONDARY_NAV: { id: RouteId; label: string }[] = [
  { id: 'materials', label: 'Wood & Materials' },
  { id: 'custom', label: 'Custom Studio' },
];

export function Header({
  currentRoute,
  activeCategory,
  searchQuery,
  cartCount,
  onSearchChange,
  onSearchSubmit,
  onNavigate,
  onTopNavSelect,
  onSelectTopCategory,
  onOpenCart,
}: HeaderProps) {
  const { products, settings, phoneHref } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const displayPhone = settings.whatsappPhone.replace(/-/g, ' ');

  const isNavActive = (id: TopNavTarget): boolean => {
    if (id === 'home') return currentRoute === 'home';
    if (id === 'about') return currentRoute === 'about';
    if (id === 'catalog') return currentRoute === 'shop';
    if (id === 'contact') return currentRoute === 'contact';
    return false;
  };

  const handleLinkClick = (route: RouteId) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onNavigate(route);
  };

  const handleCenterNavClick = (target: TopNavTarget) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onTopNavSelect(target);
  };

  const handleSearchFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMobileOpen(false);
    setSearchOpen(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Row 1: Sleek Single-Line Top Header Bar (Logo + Name | HOME, ABOUT US, CATALOG, CONTACT US | CALL NOW + BOOK NOW) */}
      <div className="border-b border-cream-border bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 sm:gap-5 px-3 sm:px-6 lg:px-8">
          {/* Left: Existing Logo & Brand Name */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleCenterNavClick('home');
            }}
            className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 text-walnut transition-colors hover:text-teak"
          >
            <img
              src="/assets/aistudio/dw_e29efd09.png"
              alt="Dhanbad Woodcraft logo"
              loading="eager"
              decoding="async"
              className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain shrink-0 rounded-md [image-rendering:auto]"
            />
            <span className="font-serif text-[17px] sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap">
              {BRAND.name}
            </span>
          </a>

          {/* Center: Clean Single-Line Uppercase Nav Links (Desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {CENTER_NAV.map((item) => {
              const active = isNavActive(item.id);
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleCenterNavClick(item.id);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative py-1 text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors ${
                    active ? 'text-walnut' : 'text-walnut-muted hover:text-teak'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-teak"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right: Phone Badge (md+ only) + Book Button + Mobile Hamburger Icon */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <a
              href={phoneHref}
              className="hidden md:inline-flex items-center gap-2 rounded-lg border border-walnut/30 bg-cream-surface/70 px-3 py-2 text-[11px] xl:text-xs font-bold tracking-[0.06em] uppercase text-walnut transition-colors hover:border-teak hover:text-teak whitespace-nowrap shrink-0"
            >
              <Phone className="h-3.5 w-3.5 text-teak shrink-0" aria-hidden="true" />
              <span>CALL NOW</span>
              <span className="text-walnut-subtle font-normal" aria-hidden="true">
                |
              </span>
              <span className="tabular-nums">{displayPhone}</span>
            </a>

            <button
              type="button"
              onClick={() => handleCenterNavClick('contact')}
              className="inline-flex items-center justify-center rounded-lg bg-teak px-3 md:px-5 py-2 text-[11px] sm:text-xs font-bold tracking-[0.08em] uppercase text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span className="md:hidden">Book</span>
              <span className="hidden md:inline">BOOK NOW</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setSearchOpen(false);
                setMobileOpen((prev) => !prev);
              }}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex lg:hidden items-center justify-center rounded-lg border border-cream-border bg-cream-surface/60 p-2 text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: Preserved Deep Walnut Category Thumbnail Strip (All + 11 Categories) + Compact Search & Cart */}
      <div className="bg-walnut text-cream border-b border-walnut-soft">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 sm:px-6 lg:px-8">
          <nav
            aria-label="Furniture categories"
            className="flex-1 min-w-0 overflow-x-auto no-scrollbar"
          >
            <div className="flex items-center gap-1.5 py-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onSelectTopCategory('All');
                }}
                aria-current={
                  currentRoute === 'shop' && activeCategory === 'All' ? 'true' : undefined
                }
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

          {/* Compact Search Toggle & Cart Button (Preserves Full Storefront Search & Checkout) */}
          <div className="flex items-center gap-1.5 pl-2 border-l border-cream/15 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                setSearchOpen((prev) => !prev);
              }}
              aria-label="Toggle furniture search bar"
              aria-expanded={searchOpen}
              className={`hidden md:inline-flex items-center justify-center rounded-lg p-2 transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-teak text-cream'
                  : 'text-cream/90 hover:bg-walnut-soft hover:text-cream'
              }`}
            >
              {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart, ${cartCount} items`}
              className="inline-flex items-center gap-1.5 rounded-lg bg-walnut-soft px-2.5 sm:px-3 py-1.5 text-xs font-semibold text-cream border border-cream/15 transition-colors hover:bg-teak whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span className="hidden sm:inline">Cart</span>
              <span className="tabular-nums text-amber-soft">({cartCount})</span>
            </button>
          </div>
        </div>
      </div>

      {/* Expandable Desktop Search Bar Directly Beneath Category Strip */}
      {searchOpen && (
        <div className="hidden md:block border-b border-cream-border bg-cream-surface/95 backdrop-blur-sm">
          <form
            onSubmit={handleSearchFormSubmit}
            role="search"
            aria-label="Search solid wood furniture"
            className="mx-auto flex max-w-3xl items-center gap-2 px-4 sm:px-6 lg:px-8 py-3"
          >
            <div className="relative flex flex-1 items-center">
              <Search
                className="pointer-events-none absolute left-3 h-4 w-4 text-walnut-subtle"
                aria-hidden="true"
              />
              <input
                type="search"
                autoFocus
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search beds, sofas, mandirs, teak doors..."
                aria-label="Search solid wood furniture"
                className="w-full rounded-l-lg border border-r-0 border-cream-border bg-cream pl-9 pr-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-r-lg border border-teak bg-teak px-4 py-2 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Mobile Slide-Down Navigation Drawer (Smooth Open/Close) */}
      <div
        id="mobile-nav-drawer"
        className={`lg:hidden grid transition-all duration-200 ease-out ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 border-b border-cream-border'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden bg-cream">
          <div className="px-4 py-4 space-y-3.5">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {CENTER_NAV.map((item) => {
                const active = isNavActive(item.id);
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={(e) => {
                      e.preventDefault();
                      handleCenterNavClick(item.id);
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`rounded-lg px-3.5 py-2.5 text-xs font-bold tracking-[0.12em] uppercase transition-colors ${
                      active
                        ? 'bg-cream-surface text-walnut border-l-2 border-teak'
                        : 'text-walnut-soft hover:bg-cream-surface/80 hover:text-teak'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Primary Mobile Action Buttons: CALL NOW & BOOK NOW */}
            <div className="flex flex-col gap-2 pt-2 border-t border-cream-border">
              <a
                href={phoneHref}
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-walnut/30 bg-cream-surface px-4 py-2.5 text-xs font-bold tracking-[0.06em] uppercase text-walnut hover:border-teak hover:text-teak transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-teak shrink-0" aria-hidden="true" />
                <span className="tabular-nums">CALL NOW: {displayPhone}</span>
              </a>

              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => handleCenterNavClick('contact')}
                className="inline-flex w-full items-center justify-center rounded-lg bg-teak px-4 py-2.5 text-xs font-bold tracking-[0.1em] uppercase text-cream transition-colors hover:bg-teak-hover cursor-pointer"
              >
                BOOK NOW
              </button>
            </div>

            {/* Mobile Search Bar */}
            <form onSubmit={handleSearchFormSubmit} role="search" className="flex md:hidden pt-1">
              <div className="relative flex w-full items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-walnut-subtle"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  tabIndex={mobileOpen ? 0 : -1}
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder="Search beds, sofas, mandirs..."
                  aria-label="Search solid wood furniture"
                  className="w-full rounded-l-lg border border-r-0 border-cream-border bg-cream-surface/70 pl-9 pr-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:bg-cream focus:outline-none"
                />
                <button
                  type="submit"
                  tabIndex={mobileOpen ? 0 : -1}
                  className="rounded-r-lg border border-teak bg-teak px-3.5 py-2 text-sm font-semibold text-cream whitespace-nowrap cursor-pointer"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Secondary Workshop Links */}
            <div className="pt-2 border-t border-cream-border flex flex-wrap gap-x-4 gap-y-2 px-1 text-xs text-walnut-muted">
              {MOBILE_SECONDARY_NAV.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className="font-medium text-walnut-soft hover:text-teak transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#privacy"
                tabIndex={mobileOpen ? 0 : -1}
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
                tabIndex={mobileOpen ? 0 : -1}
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
                tabIndex={mobileOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('returns');
                }}
                className="hover:text-teak"
              >
                Returns & Warranty
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
