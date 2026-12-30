import { ArrowUpRight, Lock, Mail, MapPin, Phone } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BRAND, RouteId } from '../data/brand';
import { CATEGORIES, Category, WoodGradeId } from '../data/products';

interface FooterProps {
  onNavigate: (
    route: RouteId,
    category?: 'All' | Category,
    grade?: 'all' | WoodGradeId
  ) => void;
}

const SHOP_CATEGORIES: Category[] = CATEGORIES.filter(
  (c): c is Category => c !== 'All'
);

export function Footer({ onNavigate }: FooterProps) {
  const { products, settings, phoneHref, buildStoreWhatsAppUrl } = useStore();
  const waQuickLink = buildStoreWhatsAppUrl(
    `Namaste ${BRAND.name}, I would like to enquire about your solid wood furniture collection.`
  );

  return (
    <footer className="bg-walnut text-cream border-t border-walnut-soft">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Address */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-block font-serif text-2xl font-bold text-cream tracking-tight hover:text-amber-soft transition-colors"
            >
              {BRAND.name}
            </a>
            <p className="text-sm leading-relaxed text-amber-soft/90 max-w-sm">
              {BRAND.tagline}. {products.length} handcrafted designs across 11 solid-wood
              categories—built at our Tetulmari workshop or crafted on-site in Dhanbad.
            </p>
            <div className="space-y-2.5 pt-2 text-sm text-cream/90">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-amber" aria-hidden="true" />
                <span>{settings.workshopAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <a
                  href={phoneHref}
                  className="hover:text-amber transition-colors tabular-nums"
                >
                  {settings.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
                <a
                  href={`mailto:${settings.contactEmail}`}
                  className="hover:text-amber transition-colors"
                >
                  {settings.contactEmail}
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: All 11 Categories */}
          <div className="lg:col-span-4 space-y-3">
            <h3 className="font-serif text-base font-semibold text-cream">
              11 Furniture Categories ({products.length})
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-xs sm:text-sm text-amber-soft/85">
              <li>
                <a
                  href="#shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('shop', 'All', 'all');
                  }}
                  className="hover:text-cream transition-colors font-medium"
                >
                  All Catalog ({products.length})
                </a>
              </li>
              {SHOP_CATEGORIES.map((category) => (
                <li key={category}>
                  <a
                    href="#shop"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('shop', category, 'all');
                    }}
                    className="hover:text-cream transition-colors"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Workshop Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-semibold text-cream">Explore</h3>
            <ul className="space-y-2 text-sm text-amber-soft/85">
              <li>
                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('home');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#materials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('materials');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Wood & Materials
                </a>
              </li>
              <li>
                <a
                  href="#custom"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('custom');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Custom Studio
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('about');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('contact');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & WhatsApp */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="font-serif text-base font-semibold text-cream">Policies</h3>
            <ul className="space-y-2 text-sm text-amber-soft/85">
              <li>
                <a
                  href="#privacy"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('privacy');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="#terms"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('terms');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Terms & Conditions
                </a>
              </li>
              <li>
                <a
                  href="#returns"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('returns');
                  }}
                  className="hover:text-cream transition-colors"
                >
                  Returns & Warranty
                </a>
              </li>
            </ul>

            <div className="pt-3">
              <a
                href={waQuickLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-teak px-3.5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap"
              >
                WhatsApp Desk
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <p className="mt-2 text-xs text-amber-soft/75">{BRAND.hours}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright + Highlighted Admin Panel Button */}
        <div className="mt-12 pt-6 border-t border-cream/15 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-amber-soft/80">
          <p>
            © {new Date().getFullYear()} {BRAND.name} · {settings.workshopAddress} ·{' '}
            {settings.contactPhone}
          </p>
          <div className="flex flex-wrap items-center gap-4 text-amber-soft/75">
            <span>Direct WhatsApp order & timber quote verification enabled</span>
            <a
              href="/admin"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('admin');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-amber/70 bg-amber-soft px-4 py-2 text-xs font-bold tracking-[0.06em] uppercase text-walnut shadow-sm transition-colors hover:bg-cream hover:border-cream whitespace-nowrap shrink-0"
            >
              <Lock className="h-3.5 w-3.5 text-walnut shrink-0" aria-hidden="true" />
              <span>Admin Panel</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
