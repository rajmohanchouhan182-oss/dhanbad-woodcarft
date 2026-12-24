import {
  ArrowRight,
  Award,
  CheckCircle2,
  Hammer,
  Layers,
  PackageCheck,
  ShieldCheck,
  Sofa,
  Sparkles,
  Truck,
  Wrench,
} from 'lucide-react';
import { BRAND, buildWhatsAppUrl, RouteId } from '../data/brand';
import { WOOD_GRADES, WoodGradeId } from '../data/pricing';
import { Category, POLISH_FINISHES, PRODUCTS } from '../data/products';

interface MaterialsPageProps {
  onNavigate: (route: RouteId, category?: 'All' | Category, grade?: 'all' | WoodGradeId) => void;
}

const CFT_BENCHMARKS: {
  furniture: string;
  category: Category;
  cftRange: string;
  typicalWeight: string;
  backingSpec: string;
}[] = [
  {
    furniture: 'King / Queen Solid Wood Beds',
    category: 'Beds',
    cftRange: '7.4 – 17.8 CFT',
    typicalWeight: '85 – 165 kg',
    backingSpec: '18mm & 12mm ISI BWP Marine Gurjan Ply (box base)',
  },
  {
    furniture: 'Floor & Wall Pooja Mandirs',
    category: 'Pooja Mandirs',
    cftRange: '1.5 – 7.2 CFT',
    typicalWeight: '18 – 75 kg',
    backingSpec: '12mm ISI BWP Marine Gurjan Ply (back & drawers)',
  },
  {
    furniture: '2 to 10-Seater Dining Sets',
    category: 'Dining Tables',
    cftRange: '3.6 – 16.4 CFT',
    typicalWeight: '45 – 190 kg',
    backingSpec: '100% Solid Hardwood top & legs (12mm BWP seat pans)',
  },
  {
    furniture: 'Sofa Sets, L-Shapes & Diwans',
    category: 'Sofa Sets',
    cftRange: '5.4 – 16.5 CFT',
    typicalWeight: '70 – 175 kg',
    backingSpec: '18mm ISI BWP Marine Ply decks + 40D HR cushions',
  },
  {
    furniture: 'Executive & Student Study Tables',
    category: 'Study Tables',
    cftRange: '1.8 – 7.4 CFT',
    typicalWeight: '24 – 72 kg',
    backingSpec: '12mm ISI BWP Marine Ply drawer bottoms & rear apron',
  },
  {
    furniture: '1 to 5-Door Solid Wood Wardrobes',
    category: 'Wardrobes',
    cftRange: '6.8 – 22.4 CFT',
    typicalWeight: '80 – 220 kg',
    backingSpec: '18mm shelves + 12mm ISI BWP Marine Gurjan back panel',
  },
  {
    furniture: 'Library & Ladder Bookshelves',
    category: 'Bookshelves',
    cftRange: '1.6 – 7.8 CFT',
    typicalWeight: '22 – 82 kg',
    backingSpec: '12mm ISI BWP Marine Ply enclosed back & base cabinet',
  },
  {
    furniture: 'Modular Kitchen & Storage Units',
    category: 'Modular Kitchen & Storage',
    cftRange: '2.5 – 11.2 CFT',
    typicalWeight: '30 – 130 kg',
    backingSpec: '18mm ISI BWP Boiling Water Proof Marine Gurjan carcasses',
  },
  {
    furniture: 'Bedroom Dressers, Chests & Mirrors',
    category: 'Bedroom Essentials',
    cftRange: '1.8 – 8.1 CFT',
    typicalWeight: '20 – 85 kg',
    backingSpec: '12mm ISI BWP Marine Ply drawer bottoms & mirror backs',
  },
  {
    furniture: 'TV Consoles, Shoe Racks & Utility',
    category: 'Living & Home Utility',
    cftRange: '1.5 – 6.8 CFT',
    typicalWeight: '18 – 78 kg',
    backingSpec: '12mm ISI BWP Marine Ply console backs & drawer bases',
  },
  {
    furniture: 'Doors, Chaukhats, Windows & Rods',
    category: 'Doors, Windows & Curtain Fittings',
    cftRange: '0.7 – 14.6 CFT',
    typicalWeight: '8 – 110 kg',
    backingSpec: '100% Solid Seasoned Hardwood (zero hollow-core filler)',
  },
];

const RAW_MATERIAL_PILLARS = [
  {
    icon: Layers,
    title: 'Timber Quantity Used (कितनी लकड़ी लगी है)',
    detail:
      'Every product card and Quick-View sheet lists exact Cubic Feet (CFT) solid timber volume—for example, 14.5 CFT solid Sheesham in a Box-Storage King Bed, 4.5 CFT in a Jaali Pooja Mandir, and 10.5 CFT in a 6-Seater Dining Set.',
  },
  {
    icon: ShieldCheck,
    title: 'Plywood & Backing (प्लाईवुड व बोर्ड)',
    detail:
      'Where sheet material is structurally needed—bed storage bottoms, kitchen carcasses, wardrobe backs, and drawer bases—we strictly use 18mm & 12mm ISI-Marked BWP Marine Gurjan Plywood. Zero particleboard or MDF ever enters our workshop.',
  },
  {
    icon: Hammer,
    title: 'Joinery & Adhesives (जोड़ और गोंद)',
    detail:
      'Load-bearing corners rely on traditional interlocking Mortise-and-Tenon (चूल-खांचा) wood joinery reinforced with Pidilite Fevicol Marine / D3 Waterproof Adhesive and rust-proof solid brass or stainless-steel screws.',
  },
  {
    icon: Wrench,
    title: 'Hardware & Fittings (कब्जे, चैनल और कुंडी)',
    detail:
      'Drawers glide on heavy-duty Hettich / Ebco Soft-Close Telescopic Channels, hydraulic beds lift on 304-grade Stainless Steel gas pistons, and Pooja Mandirs & main doors feature cast solid antique brass hardware.',
  },
  {
    icon: Sofa,
    title: 'Cushioning & Upholstery (गद्दी व कपड़ा)',
    detail:
      'Sofa sets, upholstered headboards, bedroom benches, and dining chairs use 40-Density Sleepwell / Feather-Foam High-Resilience cushions wrapped in breathable oatmeal linen, spill-resistant suede, or premium leatherette.',
  },
  {
    icon: Sparkles,
    title: 'Polish & Finish (पॉलिश और कोटिंग)',
    detail:
      'Five progressive hand-sanding passes followed by a 4-coat Asian Paints PU (Polyurethane) or Natural Melamine Matte Finish in Honey Oak, Royal Walnut, Natural Teak, or Rosewood for moisture and scratch protection.',
  },
];

const DELIVERY_STEPS = [
  {
    step: 'Step 01',
    icon: PackageCheck,
    title: '3-Layer Protective Packaging',
    subtitle: 'Tetulmari Workshop Dispatch Bay',
    description:
      'Every corner is wrapped in thick EPE foam sheets, shielded with corrugated edge guards, and sealed in waterproof stretch-film wrap at our Nichitpur Township workshop.',
  },
  {
    step: 'Step 02',
    icon: Truck,
    title: 'Dedicated Padded Transport',
    subtitle: 'Repeat Buyers Get 10%–25% OFF Delivery',
    description:
      'Dispatched via dedicated padded closed-body tempo/truck across Dhanbad, Jharia, Katras, Govindpur, Sindri, Bokaro, and across Jharkhand. Repeat customers automatically receive 10%–25% OFF delivery charges.',
  },
  {
    step: 'Step 03',
    icon: Wrench,
    title: 'Free On-Site Carpenter Assembly',
    subtitle: 'Workshop-Built or On-Site Carpentry',
    description:
      'Choose Built at Dhanbad Workshop or On-Site Home Carpentry. Our own master carpenter visits your home on delivery day to assemble beds, wardrobes, doors, and kitchens cleanly at zero extra assembly fee.',
  },
];

export function MaterialsPage({ onNavigate }: MaterialsPageProps) {
  const waTimberInspectionUrl = buildWhatsAppUrl(
    `Namaste ${BRAND.name}, I read your Wood Grades & Materials guide and would like to inspect raw Grade A+ / Grade A timber at your Tetulmari workshop.`
  );

  return (
    <div>
      <section className="wood-grain-subtle border-b border-cream-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              Wood Grades, Raw Materials & Doorstep Delivery
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold leading-tight text-walnut">
              Complete Timber & Craftsmanship Transparency
            </h1>
            <p className="mt-4 text-base sm:text-lg leading-relaxed text-walnut-soft">
              Before placing an order, inspect the exact wood grade, Cubic Feet (CFT) timber
              volume, ISI BWP Marine plywood rating, adhesive, hardware brand, and delivery process
              behind every piece we craft in Tetulmari, Dhanbad.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#shop"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('shop', 'All', 'all');
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors whitespace-nowrap"
              >
                Explore All {PRODUCTS.length} Products
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={waTimberInspectionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-walnut/30 bg-cream px-5 py-2.5 text-sm font-semibold text-walnut hover:bg-cream-surface transition-colors whitespace-nowrap"
              >
                Book Timber Inspection on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 1: Wood Grades */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
            01. Timber Grades at Our Dhanbad Workshop
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-walnut">
            Available Timber Types & Grades
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-medium text-walnut-muted">
            किस दर्जे की लकड़ी हमारे पास उपलब्ध है — Select any grade dynamically inside every
            product’s Quick-View window.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WOOD_GRADES.map((grade) => (
            <article
              key={grade.id}
              className={`flex flex-col rounded-xl border p-6 sm:p-7 warm-shadow ${
                grade.id === 'grade-a-plus'
                  ? 'border-teak/60 bg-cream'
                  : 'border-cream-border bg-cream-surface/65'
              }`}
            >
              <div className="flex items-baseline justify-between gap-3 border-b border-cream-border pb-4">
                <div>
                  <p className="text-xs font-semibold text-teak uppercase tracking-wider">
                    {grade.code} · {grade.priceDeltaLabel}
                  </p>
                  <h3 className="mt-1 font-serif text-xl font-bold text-walnut leading-snug">
                    {grade.shortLabel}
                  </h3>
                  <p className="mt-0.5 text-xs text-walnut-muted">{grade.hindiTitle}</p>
                </div>
                <span className="font-serif text-lg font-bold text-walnut tabular-nums whitespace-nowrap shrink-0">
                  {grade.warrantyYears} Yr
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-walnut-soft">{grade.summary}</p>

              <dl className="mt-5 space-y-2.5 text-xs border-t border-cream-border/80 pt-4">
                <div className="flex justify-between gap-3">
                  <dt className="text-walnut-muted">Available Woods</dt>
                  <dd className="font-semibold text-walnut text-right">{grade.timbers}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-walnut-muted">Hindi Reference</dt>
                  <dd className="font-medium text-walnut-soft text-right">{grade.hindiTimbers}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-walnut-muted">Moisture Content</dt>
                  <dd className="font-semibold text-walnut text-right tabular-nums">
                    {grade.moisture}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-walnut-muted">Termite Warranty</dt>
                  <dd className="font-semibold text-moss text-right">{grade.warrantyLabel}</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-walnut-muted">Pricing Rule</dt>
                  <dd className="font-semibold text-teak text-right tabular-nums">
                    {grade.id === 'grade-a-plus'
                      ? '+20% over Grade A Base'
                      : grade.id === 'grade-a'
                        ? 'Standard Catalog Price'
                        : '-15% below Grade A Base'}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs text-walnut-muted leading-relaxed">
                <span className="font-semibold text-walnut">Best For:</span> {grade.bestFor}
              </p>

              <button
                type="button"
                onClick={() => onNavigate('shop', 'All', grade.id)}
                className="mt-auto pt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teak hover:text-teak-hover transition-colors cursor-pointer"
              >
                Browse {grade.code} Pieces in Shop
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* SECTION 2: Raw Material & Hardware Transparency */}
      <section className="border-y border-cream-border bg-cream-surface/75">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              02. Inside Every Piece We Build
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-walnut">
              Complete Raw Material & Hardware Transparency
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-medium text-walnut-muted">
              एक फर्नीचर बनाने में क्या-क्या सामग्री लगती है — Every adhesive, ply sheet, channel,
              and polish coat documented openly.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {RAW_MATERIAL_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-cream-border bg-cream p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cream-surface border border-cream-border text-teak">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-walnut leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-walnut-soft">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 4-Coat Polish Shades */}
          <div className="mt-10 rounded-xl border border-cream-border bg-cream p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-cream-border">
              <div>
                <h3 className="font-serif text-lg font-semibold text-walnut">
                  4-Coat Asian Paints PU / Natural Melamine Matte Shades
                </h3>
                <p className="text-xs text-walnut-muted">
                  Available across all {PRODUCTS.length} designs at zero extra polish-shade charge.
                </p>
              </div>
              <span className="text-xs font-medium text-walnut-soft">
                Moisture, Heat & Scratch Protected
              </span>
            </div>

            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {POLISH_FINISHES.map((polish) => (
                <div
                  key={polish.name}
                  className="flex items-start gap-3 rounded-lg bg-cream-surface/65 p-3.5 border border-cream-border"
                >
                  <span
                    className="h-8 w-8 rounded-lg shrink-0 border border-walnut/20"
                    style={{ backgroundColor: polish.swatch }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-walnut">{polish.name}</p>
                    <p className="mt-0.5 text-xs text-walnut-muted leading-snug">{polish.note}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 11-Category CFT Benchmark Table */}
          <div className="mt-10 overflow-hidden rounded-xl border border-cream-border bg-cream">
            <div className="px-6 py-4 border-b border-cream-border flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-serif text-lg font-semibold text-walnut">
                  Cubic Feet (CFT) Solid Timber Consumption Across All 11 Categories
                </h3>
                <p className="text-xs text-walnut-muted">
                  Actual finished timber volume & BWP Marine Ply specifications
                </p>
              </div>
              <span className="text-xs font-semibold text-teak">Zero Particleboard Guarantee</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-cream-surface text-walnut-muted border-b border-cream-border">
                  <tr>
                    <th className="px-5 py-3 font-semibold">Category</th>
                    <th className="px-5 py-3 font-semibold">Solid Timber (CFT)</th>
                    <th className="px-5 py-3 font-semibold">Typical Weight</th>
                    <th className="px-5 py-3 font-semibold">Backing & Base Standard</th>
                    <th className="px-5 py-3 font-semibold text-right">Explore</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-border/80">
                  {CFT_BENCHMARKS.map((row) => (
                    <tr key={row.category} className="hover:bg-cream-surface/40 transition-colors">
                      <td className="px-5 py-3.5 font-medium text-walnut">{row.furniture}</td>
                      <td className="px-5 py-3.5 font-semibold text-teak tabular-nums whitespace-nowrap">
                        {row.cftRange}
                      </td>
                      <td className="px-5 py-3.5 text-walnut-soft tabular-nums whitespace-nowrap">
                        {row.typicalWeight}
                      </td>
                      <td className="px-5 py-3.5 text-walnut-muted">{row.backingSpec}</td>
                      <td className="px-5 py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onNavigate('shop', row.category, 'all')}
                          className="text-xs font-semibold text-walnut underline decoration-teak underline-offset-2 hover:text-teak cursor-pointer"
                        >
                          View 12 Items
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: Doorstep Delivery & Installation Process */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-18">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
            03. Safe Delivery & Home Assembly
          </p>
          <h2 className="mt-2 font-serif text-2xl sm:text-4xl font-bold text-walnut">
            Doorstep Delivery & Installation Process
          </h2>
          <p className="mt-1.5 text-sm sm:text-base font-medium text-walnut-muted">
            आपके घर तक सुरक्षित कैसे पहुँचेगी — Handled end-to-end by our own Tetulmari workshop
            dispatch & carpenter crew.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {DELIVERY_STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="rounded-xl border border-cream-border bg-cream-surface/60 p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-teak tabular-nums">
                    {item.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cream border border-cream-border text-walnut">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-walnut">{item.title}</h3>
                <p className="mt-1 text-xs font-medium text-walnut-muted">{item.subtitle}</p>
                <p className="mt-3 text-sm leading-relaxed text-walnut-soft">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-10 rounded-xl bg-walnut p-7 sm:p-9 text-cream flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-amber">
              <Award className="h-4 w-4" aria-hidden="true" />
              <span>Repeat Customers Save 10%–25% OFF Delivery Charges</span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-cream">
              Serving Dhanbad, Jharia, Katras, Govindpur, Sindri & Bokaro
            </h3>
            <p className="text-sm text-amber-soft/90 leading-relaxed">
              Every order includes complimentary master carpenter installation on delivery day—and
              returning Dhanbad Woodcraft families receive automatic 10%–25% savings on delivery
              charges inside the Cart Drawer.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-amber-soft/80">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                Built at Dhanbad Workshop or On-Site Home Carpentry
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
                Written 5 / 10 / 15-Year Timber Warranty Card
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('shop', 'All', 'all');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-3 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors whitespace-nowrap"
            >
              Browse All {PRODUCTS.length} Products
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#custom"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('custom');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-cream/30 px-5 py-3 text-sm font-semibold text-cream hover:bg-walnut-soft transition-colors whitespace-nowrap"
            >
              Custom Wood Quote
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
