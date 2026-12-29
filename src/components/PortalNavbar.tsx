import { Lock, Menu, User, X } from 'lucide-react';
import React, { useState } from 'react';
import { ActivePage, usePortal } from '../context/PortalContext';

interface PortalNavbarProps {
  activePage: ActivePage;
  isAdminAuthenticated: boolean;
  onNavigate: (page: ActivePage) => void;
  onOpenAuthModal: (tab: 'login' | 'register' | 'admin') => void;
}

const NAV_ITEMS: { id: Exclude<ActivePage, 'admin'>; label: string }[] = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'departments', label: 'DEPARTMENTS' },
  { id: 'jobs', label: 'OPEN JOBS' },
  { id: 'contact', label: 'CONTACT' },
];

export function PortalNavbar({
  activePage,
  isAdminAuthenticated,
  onNavigate,
  onOpenAuthModal,
}: PortalNavbarProps) {
  const { siteSettings } = usePortal();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (page: ActivePage) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cream-border bg-cream/95 backdrop-blur-sm shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 sm:gap-5 px-3 sm:px-6 lg:px-8">
        {/* Left: Existing Logo + Editable Brand Name */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 min-w-0 text-walnut transition-colors hover:text-teak cursor-pointer"
        >
          <img
            src={siteSettings.logoUrl || '/assets/aistudio/dw_e29efd09.png'}
            alt={`${siteSettings.brandName} logo`}
            loading="eager"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              if (img.dataset.fallback !== '1') {
                img.dataset.fallback = '1';
                img.src = '/assets/aistudio/dw_e29efd09.png';
              }
            }}
            className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 object-contain shrink-0 rounded-md [image-rendering:auto]"
          />
          <span className="font-serif text-[17px] sm:text-xl md:text-2xl font-bold tracking-tight whitespace-nowrap">
            {siteSettings.brandName}
          </span>
        </button>

        {/* Center: Strictly Single-Line Desktop Nav Links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-xs font-bold tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive ? 'text-walnut' : 'text-walnut-muted hover:text-teak'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-teak"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Login / Register Button (+ Admin shortcut if already unlocked) & Mobile Hamburger */}
        <div className="flex items-center gap-2 shrink-0">
          {isAdminAuthenticated && (
            <button
              type="button"
              onClick={() => handleNavClick('admin')}
              className={`hidden md:inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-[11px] font-bold tracking-[0.08em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activePage === 'admin'
                  ? 'border-walnut bg-walnut text-cream'
                  : 'border-walnut/30 bg-cream-surface text-walnut hover:border-teak hover:text-teak'
              }`}
            >
              <Lock className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span>Admin</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenAuthModal('login');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-teak px-3.5 md:px-4 py-2 text-[11px] sm:text-xs font-bold tracking-[0.07em] uppercase text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Login / Register</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="portal-mobile-drawer"
            className="inline-flex lg:hidden items-center justify-center rounded-lg border border-cream-border bg-cream-surface/60 p-2 text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Slide-Down Drawer */}
      <div
        id="portal-mobile-drawer"
        className={`lg:hidden grid transition-all duration-200 ease-out ${
          mobileOpen
            ? 'grid-rows-[1fr] opacity-100 border-t border-cream-border'
            : 'grid-rows-[0fr] opacity-0 pointer-events-none'
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="overflow-hidden bg-cream">
          <div className="px-4 py-4 space-y-3">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    tabIndex={mobileOpen ? 0 : -1}
                    onClick={() => handleNavClick(item.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full rounded-lg px-3.5 py-2.5 text-left text-xs font-bold tracking-[0.12em] uppercase transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-cream-surface text-walnut border-l-2 border-teak'
                        : 'text-walnut-soft hover:bg-cream-surface/80 hover:text-teak'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 pt-2 border-t border-cream-border">
              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuthModal('login');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-xs font-bold tracking-[0.09em] uppercase text-cream hover:bg-teak-hover transition-colors cursor-pointer"
              >
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Login / Register</span>
              </button>

              <button
                type="button"
                tabIndex={mobileOpen ? 0 : -1}
                onClick={() => {
                  setMobileOpen(false);
                  if (isAdminAuthenticated) {
                    onNavigate('admin');
                  } else {
                    onOpenAuthModal('admin');
                  }
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-walnut/30 bg-cream-surface px-4 py-2.5 text-xs font-bold tracking-[0.09em] uppercase text-walnut hover:border-teak hover:text-teak transition-colors cursor-pointer"
              >
                <Lock className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                <span>{isAdminAuthenticated ? 'Open Admin Panel' : 'Admin Login'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
