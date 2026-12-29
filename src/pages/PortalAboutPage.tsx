import { ArrowRight, Award, HeartHandshake, ShieldCheck, Wrench } from 'lucide-react';
import React from 'react';
import workshopImg from '../assets/images/workshop_karigar_craft_1797179754987.jpg';
import { ActivePage, usePortal } from '../context/PortalContext';

interface PortalAboutPageProps {
  onNavigate: (page: ActivePage) => void;
}

const BENEFITS = [
  {
    icon: Award,
    title: 'Timely Pay & Skill Incentives',
    description:
      'Transparent monthly salaries paid on schedule, plus craftsmanship bonuses for precision finishing and zero-rework deliveries.',
  },
  {
    icon: ShieldCheck,
    title: 'Clean & Safe Workshop',
    description:
      'Dedicated dust-extracted sanding bays, well-ventilated PU polish rooms, safety gear, and modern woodworking machinery.',
  },
  {
    icon: Wrench,
    title: 'Direct Master Mentorship',
    description:
      'Junior artisans train side by side with veteran Dhanbad karigars in traditional mortise-and-tenon joinery and hand carving.',
  },
  {
    icon: HeartHandshake,
    title: 'Stability & Growth Across Cities',
    description:
      'Clear career paths from workshop apprentice to senior mistri, site installation lead, or showroom design advisor across Jharkhand.',
  },
];

export function PortalAboutPage({ onNavigate }: PortalAboutPageProps) {
  const { siteSettings } = usePortal();

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-14">
      {/* Page Header & Vision */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">
            About {siteSettings.brandName}
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold leading-tight text-walnut">
            Our Vision, Workshop Heritage & Team Culture
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-walnut-muted">
            Rooted in Tetulmari, Dhanbad, {siteSettings.brandName} was built to preserve honest
            Indian solid-wood craftsmanship while offering skilled artisans stable, dignified, and
            rewarding careers. Every piece we build uses seasoned hardwood, honest joinery, and
            unhurried attention to detail.
          </p>
          <p className="text-sm sm:text-base leading-relaxed text-walnut-muted">
            Whether you specialize in hand-chiseled pooja mandirs, kiln-seasoned timber grading,
            4-coat PU polishing, modular site fitting, or guiding families inside our showroom, you
            will find a supportive workshop where quality work is seen and valued.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('jobs')}
              className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-cream hover:bg-teak-hover transition-colors cursor-pointer"
            >
              <span>Explore Open Jobs</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-walnut/25 bg-cream px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-walnut hover:border-teak hover:text-teak transition-colors cursor-pointer"
            >
              <span>Contact Hiring Desk</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-cream-border bg-cream warm-shadow">
            <img
              src={workshopImg}
              alt="Master carpenter shaping seasoned solid wood inside the Dhanbad Woodcraft workshop"
              className="h-72 sm:h-[420px] w-full object-cover"
            />
            <div className="border-t border-cream-border bg-cream-surface/80 px-5 py-3.5 text-xs font-medium text-walnut-soft">
              Tetulmari Workshop · Traditional joinery meets modern seasoning and finishing bays
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Culture Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-cream-border bg-cream-surface/65 p-6 sm:p-8 space-y-2.5 warm-shadow">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">Our Vision</p>
          <h2 className="font-serif text-2xl font-bold text-walnut">
            Furniture That Outlasts Trends
          </h2>
          <p className="text-sm leading-relaxed text-walnut-muted">
            To become Jharkhand’s most trusted solid-wood workshop by uniting transparent timber
            grading, generational carpentry talent, and honest family-friendly pricing without
            shortcuts or hollow substitutes.
          </p>
        </div>

        <div className="rounded-2xl border border-cream-border bg-cream-surface/65 p-6 sm:p-8 space-y-2.5 warm-shadow">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">Our Culture</p>
          <h2 className="font-serif text-2xl font-bold text-walnut">
            Craft First, People Always
          </h2>
          <p className="text-sm leading-relaxed text-walnut-muted">
            We treat every artisan, site fitter, and showroom advisor like family. Decisions are
            made openly on the workshop floor, deadlines respect quality, and every milestone is
            celebrated together.
          </p>
        </div>
      </div>

      {/* 4 Benefit Cards */}
      <section className="space-y-6">
        <div className="border-b border-cream-border pb-4">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">
            Why Work With Us
          </p>
          <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut">
            Four Core Team Benefits
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BENEFITS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="h-full flex flex-col rounded-xl border border-cream-border bg-cream-surface/55 p-6 warm-shadow"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-walnut text-amber">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-walnut leading-snug">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-walnut-muted">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
