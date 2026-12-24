import { ArrowRight, Award, Hammer, ShieldCheck, Trees } from 'lucide-react';
import { useState } from 'react';
import { ASSETS, BRAND, RouteId } from '../data/brand';

interface AboutPageProps {
  onNavigate: (route: RouteId) => void;
}

const WORKSHOP_METRICS = [
  { value: '100%', label: 'Solid Seasoned Heartwood' },
  { value: '8–12%', label: 'Calibrated Timber Moisture' },
  { value: '10 Yrs', label: 'Written Termite Warranty' },
  { value: 'Zero', label: 'MDF, Veneer or Particleboard' },
];

const STANDARDS = [
  {
    icon: Trees,
    title: 'Responsible, Seasoned Timber Sourcing',
    body: 'We procure certified plantation Sheesham, Sagwan, and aged Burma Teak planks from trusted timber yards serving Jharkhand and eastern India. Every board rests in ventilated seasoning stacks before touching a saw.',
  },
  {
    icon: Hammer,
    title: 'Master Karigars of Tetulmari',
    body: 'Our bench craftsmen bring generational command over hand planes, chisels, jaali fretwork, and traditional interlocking mortise-and-tenon joints that hold tight without relying solely on metal brackets.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for Jharkhand’s Climate',
    body: 'Dhanbad swings from 45°C dry summers to heavy monsoon humidity. Proper kiln seasoning and five-layer hand-rubbed protective finishes prevent cracking, cupping, and seasonal drawer sticking.',
  },
  {
    icon: Award,
    title: 'Transparent Workshop Pricing',
    body: 'Because you order directly from our workshop in Nichitpur Township rather than through multi-tier retail showrooms, every rupee goes into thicker timber sections, solid brass fittings, and skilled labor.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div id="about-section" className="scroll-mt-24">
      {/* Editorial Intro */}
      <section className="wood-grain-subtle border-b border-cream-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
              Our Heritage & Workshop
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-bold leading-tight text-walnut">
              Honest Joinery Rooted in Tetulmari, Dhanbad
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-walnut-soft">
              {BRAND.name} began with a straightforward belief: families in Dhanbad should never
              have to settle for hollow engineered boards disguised as solid wood. From our working
              timber shed in Nichitpur Township, Tetulmari, our artisans craft furniture meant to
              anchor your home for decades.
            </p>
          </div>

          {/* Documentary Workshop Photograph */}
          <div className="mt-10 overflow-hidden rounded-xl border border-cream-border bg-cream-surface warm-shadow">
            <div className="aspect-[16/8] w-full overflow-hidden">
              {!imgFailed ? (
                <img
                  src={ASSETS.workshopKarigar}
                  alt="Master karigar hand-planing seasoned solid Sheesham wood inside the Dhanbad Woodcraft workshop"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[260px] flex-col items-center justify-center p-8 text-center">
                  <Hammer className="h-10 w-10 text-teak" aria-hidden="true" />
                  <p className="mt-3 font-serif text-xl font-semibold text-walnut">
                    {BRAND.name} · Tetulmari Timber Workshop
                  </p>
                </div>
              )}
            </div>
            <div className="px-6 py-4 bg-cream flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-walnut-muted border-t border-cream-border">
              <span>Location: {BRAND.address}</span>
              <span>Open Workshop Visits: {BRAND.hours}</span>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKSHOP_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-xl bg-cream p-5 border border-cream-border"
              >
                <p className="font-serif text-2xl sm:text-3xl font-bold text-teak tabular-nums">
                  {item.value}
                </p>
                <p className="mt-1 text-xs sm:text-sm font-medium text-walnut-soft">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
            Workshop Standards
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
            What Sets Solid Timber Apart
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {STANDARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-cream-border bg-cream-surface/65 p-6 sm:p-7"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-cream border border-cream-border text-teak">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-semibold text-walnut">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-walnut-soft">{item.body}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 rounded-xl bg-walnut p-8 sm:p-10 text-cream flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-cream">
              Walk Through Our Timber Yard Before You Order
            </h2>
            <p className="mt-2 text-sm text-amber-soft/90 leading-relaxed">
              Touch raw Sheesham and Burma Teak grain in person, compare Honey Oak vs. Dark Walnut
              samples, and discuss custom dimensions directly with our master karigars.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('contact');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-3 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors whitespace-nowrap"
            >
              Plan a Workshop Visit
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('shop');
              }}
              className="inline-flex items-center gap-2 rounded-lg border border-cream/30 px-5 py-3 text-sm font-semibold text-cream hover:bg-walnut-soft transition-colors whitespace-nowrap"
            >
              Explore Catalog
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
