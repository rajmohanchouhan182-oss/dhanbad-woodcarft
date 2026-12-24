import { ArrowRight, CheckCircle2, Ruler, ShieldCheck, Trees } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { ASSETS, BRAND, RouteId } from '../data/brand';
import { WoodGradeId } from '../data/pricing';
import {
  CATEGORY_OVERVIEWS,
  Category,
  Product,
  TESTIMONIALS,
} from '../data/products';

interface HomePageProps {
  onNavigate: (
    route: RouteId,
    category?: 'All' | Category,
    grade?: 'all' | WoodGradeId
  ) => void;
  onQuickView: (product: Product, initialGrade?: WoodGradeId) => void;
  onAddToCart: (product: Product, selectedGrade?: WoodGradeId) => void;
}

const TRUST_STRIP = [
  { icon: Trees, text: 'Grade A+ Burma Teak · Grade A Sheesham · Grade B Marine Ply' },
  { icon: Ruler, text: 'Preset & Custom Feet (L×W×H) Sizing on Every Item' },
  { icon: ShieldCheck, text: 'Fevicol Marine / SH Joinery · Up to 15-Year Warranty' },
  { icon: CheckCircle2, text: 'Built at Dhanbad Workshop or On-Site Carpentry' },
];

export function HomePage({ onNavigate, onQuickView, onAddToCart }: HomePageProps) {
  const { products, settings, phoneHref } = useStore();

  return (
    <div>
      {/* 1. Clean Compact Hero */}
      <section
        id="home-top"
        className="scroll-mt-24 wood-grain-subtle border-b border-cream-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-teak">
                {settings.workshopAddress}
              </p>

              <h1 className="mt-3 font-serif text-3xl sm:text-5xl font-bold leading-[1.12] tracking-tight text-walnut">
                {BRAND.tagline}
              </h1>

              <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-walnut-soft">
                Browse {products.length} unique solid-wood designs across 11 room categories. Open
                any piece to pick Small / Medium / Large or enter your exact feet (L×W×H), check
                your Target Budget, and book directly on WhatsApp.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#shop"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('shop', 'All', 'all');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap"
                >
                  Open Full Catalog ({products.length})
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#materials"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('materials');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-walnut/30 bg-cream px-5 py-2.5 text-sm font-semibold text-walnut transition-colors hover:bg-cream-surface whitespace-nowrap"
                >
                  Wood Grades & Karigars
                </a>
                <a
                  href={phoneHref}
                  className="text-xs font-semibold text-walnut-soft hover:text-teak transition-colors tabular-nums ml-1"
                >
                  WhatsApp {settings.whatsappPhone}
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[260px] lg:min-h-[340px] overflow-hidden rounded-xl border border-cream-border bg-cream-surface warm-shadow">
                <img
                  src={ASSETS.heroLiving}
                  alt="Sunlit Indian living room furnished with handcrafted solid Sheesham wood furniture by Dhanbad Woodcraft"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-walnut/85 via-walnut/40 to-transparent p-5">
                  <p className="text-xs font-medium text-amber-soft">
                    Direct Tetulmari Workshop Pricing · Free Dhanbad Assembly
                  </p>
                  <p className="mt-0.5 font-serif text-lg font-semibold text-cream">
                    11 Categories · 5 Unique Solid-Wood Designs Each
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4 border-t border-cream-border pt-6">
            {TRUST_STRIP.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.text} className="flex items-center gap-2.5 text-xs text-walnut-soft">
                  <Icon className="h-4 w-4 shrink-0 text-teak" aria-hidden="true" />
                  <span className="font-medium leading-snug">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. All 11 Category Rows (Live Synced Catalog) */}
      <section
        id="catalog-section"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14"
      >
        {CATEGORY_OVERVIEWS.map((meta) => {
          const categoryItems = products.filter((p) => p.category === meta.category);
          if (categoryItems.length === 0) return null;
          return (
            <div
              key={meta.category}
              id={meta.sectionId}
              className="scroll-mt-36 border-t border-cream-border pt-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-teak tabular-nums">
                    {categoryItems.length} Unique Solid-Wood Designs · {meta.subtitle}
                  </p>
                  <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut">
                    {meta.category}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('shop', meta.category, 'all')}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teak hover:text-teak-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Explore All {meta.category} Designs
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {categoryItems.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={onQuickView}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. Local Trust Proof (Dhanbad Homeowners) */}
      <section className="border-t border-cream-border bg-cream-surface/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
                Homeowners Across Dhanbad
              </p>
              <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-walnut">
                Trusted from Saraidhela to Bank More
              </h2>
            </div>
            <p className="text-xs text-walnut-muted">
              Serving Dhanbad, Jharia, Katras, Govindpur, Sindri & Bokaro
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-xl bg-cream p-6 border border-cream-border"
              >
                <p className="text-sm leading-relaxed text-walnut-soft">“{review.quote}”</p>
                <footer className="mt-5 pt-4 border-t border-cream-border/80">
                  <p className="font-serif text-base font-semibold text-walnut">{review.name}</p>
                  <p className="mt-0.5 text-xs text-walnut-muted">
                    {review.location} · {review.itemPurchased}
                  </p>
                  <p className="mt-1 text-[11px] text-walnut-subtle">{review.date}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
