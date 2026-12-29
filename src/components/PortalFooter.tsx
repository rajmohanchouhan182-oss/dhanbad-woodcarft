import { Lock, Mail, MapPin, Phone } from 'lucide-react';
import React from 'react';
import { ActivePage, usePortal } from '../context/PortalContext';

interface PortalFooterProps {
  onNavigate: (page: ActivePage) => void;
  onOpenAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export function PortalFooter({
  onNavigate,
  onOpenAdminLogin,
  isAdminAuthenticated,
}: PortalFooterProps) {
  const { siteSettings } = usePortal();
  const telHref = `tel:${siteSettings.contactPhone.replace(/[^\d+]/g, '')}`;

  return (
    <footer className="bg-walnut text-cream border-t border-walnut-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2.5">
              <img
                src={siteSettings.logoUrl || '/assets/aistudio/dw_e29efd09.png'}
                alt={`${siteSettings.brandName} logo`}
                className="w-8 h-8 object-contain rounded-md bg-cream/95 p-0.5 shrink-0"
              />
              <span className="font-serif text-xl font-bold tracking-tight text-cream">
                {siteSettings.brandName}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-amber-soft/90 max-w-sm">
              {siteSettings.heroSubheadline}
            </p>
            <div className="space-y-2 pt-1 text-xs sm:text-sm text-cream/90">
              <p className="flex items-start gap-2">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber" aria-hidden="true" />
                <span>{siteSettings.contactAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <a href={telHref} className="hover:text-amber transition-colors tabular-nums">
                  {siteSettings.contactPhone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <a
                  href={`mailto:${siteSettings.contactEmail}`}
                  className="hover:text-amber transition-colors"
                >
                  {siteSettings.contactEmail}
                </a>
              </p>
            </div>
          </div>

          {/* Pages */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-serif text-base font-semibold text-cream">Quick Links</h3>
            <ul className="space-y-2 text-sm text-amber-soft/85">
              {(
                [
                  { id: 'home', label: 'Home' },
                  { id: 'about', label: 'About Us' },
                  { id: 'departments', label: 'Departments' },
                  { id: 'jobs', label: 'Open Jobs' },
                  { id: 'contact', label: 'Contact' },
                ] as const
              ).map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className="hover:text-cream transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Admin Access */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="font-serif text-base font-semibold text-cream">Administration</h3>
            <p className="text-xs leading-relaxed text-amber-soft/80">
              Authorized staff can manage job postings, candidate applications, inquiries, and site
              settings.
            </p>
            <button
              type="button"
              onClick={() => {
                if (isAdminAuthenticated) {
                  onNavigate('admin');
                } else {
                  onOpenAdminLogin();
                }
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-cream/25 bg-walnut-soft px-4 py-2.5 text-xs font-bold tracking-[0.08em] uppercase text-cream transition-colors hover:bg-teak hover:border-teak cursor-pointer"
            >
              <Lock className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
              <span>Admin Panel</span>
            </button>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-cream/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-amber-soft/75">
          <p>
            © {siteSettings.reelBannerYear || new Date().getFullYear()} {siteSettings.brandName} ·
            All rights reserved.
          </p>
          <p className="max-w-md sm:text-right">{siteSettings.disclaimerNote}</p>
        </div>
      </div>
    </footer>
  );
}
