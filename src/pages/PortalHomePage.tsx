import {
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import heroLivingImg from '../assets/images/hero_sheesham_living_1797179779457.jpg';
import { ActivePage, JobListing, usePortal } from '../context/PortalContext';

interface PortalHomePageProps {
  onNavigate: (page: ActivePage) => void;
  onSearchJobs: (query: string) => void;
  onSelectDepartment: (departmentName: string) => void;
  onApplyJob: (job: JobListing) => void;
}

export function PortalHomePage({
  onNavigate,
  onSearchJobs,
  onSelectDepartment,
  onApplyJob,
}: PortalHomePageProps) {
  const { siteSettings, departments, jobs } = usePortal();
  const [searchInput, setSearchInput] = useState('');

  const activeCities = useMemo(() => {
    const unique = new Set(jobs.map((j) => j.city.trim()).filter(Boolean));
    return unique.size;
  }, [jobs]);

  const featuredJobs = useMemo(() => jobs.slice(0, 3), [jobs]);

  const handleHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchJobs(searchInput.trim());
  };

  return (
    <div className="space-y-16 lg:space-y-20 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-cream-border bg-cream-surface/65 wood-grain-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              {/* Editable Reel / Banner Title & Year */}
              <div className="inline-flex flex-wrap items-center gap-2 rounded-lg border border-teak/30 bg-cream px-3.5 py-2 text-xs font-bold tracking-[0.06em] uppercase text-walnut warm-shadow">
                <Sparkles className="h-3.5 w-3.5 text-teak shrink-0" aria-hidden="true" />
                <span>{siteSettings.reelBannerTitle}</span>
                {siteSettings.reelBannerYear && (
                  <span className="rounded bg-teak px-2 py-0.5 text-[11px] font-bold text-cream tabular-nums">
                    {siteSettings.reelBannerYear}
                  </span>
                )}
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.12] tracking-tight text-walnut">
                {siteSettings.heroHeadline}
              </h1>

              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-walnut-muted">
                {siteSettings.heroSubheadline}
              </p>

              {/* Hero Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="flex flex-col sm:flex-row gap-2.5 max-w-xl pt-1"
              >
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut-subtle"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchInput}
                    onChange={(e) => setSearchInput(e.target.value)}
                    placeholder="Search roles, skills, or city (e.g., Carpenter, Dhanbad)..."
                    aria-label="Search open jobs"
                    className="w-full rounded-lg border border-cream-border bg-cream pl-10 pr-4 py-3 text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:outline-none warm-shadow"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-teak px-6 py-3 text-sm font-bold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer warm-shadow"
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  <span>Find Jobs</span>
                </button>
              </form>

              {/* Primary CTAs */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('jobs')}
                  className="inline-flex items-center gap-2 rounded-lg bg-walnut px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-cream transition-colors hover:bg-walnut-soft cursor-pointer"
                >
                  <span>Browse All {jobs.length} Open Jobs</span>
                  <ArrowRight className="h-4 w-4 text-amber" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('departments')}
                  className="inline-flex items-center gap-2 rounded-lg border border-walnut/25 bg-cream px-5 py-2.5 text-xs sm:text-sm font-bold uppercase tracking-[0.06em] text-walnut transition-colors hover:border-teak hover:text-teak cursor-pointer"
                >
                  <span>Explore {departments.length} Departments</span>
                </button>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-cream-border bg-cream warm-shadow">
                <img
                  src={heroLivingImg}
                  alt="Handcrafted solid Sheesham wood furniture inside a warm Indian living room"
                  className="h-72 sm:h-96 w-full object-cover"
                />
                <div className="border-t border-cream-border bg-cream/95 px-5 py-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-teak">
                      Direct Workshop Hiring
                    </p>
                    <p className="font-serif text-base font-bold text-walnut">
                      {siteSettings.brandName} · Jharkhand
                    </p>
                  </div>
                  <span className="rounded-lg bg-cream-surface px-3 py-1.5 text-xs font-bold text-walnut border border-cream-border tabular-nums">
                    {jobs.length} Roles Open
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Highlights Strip */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-5 warm-shadow">
            <Briefcase className="h-5 w-5 text-teak" aria-hidden="true" />
            <p className="mt-3 font-serif text-3xl font-bold text-walnut tabular-nums">
              {jobs.length}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-walnut-muted">Active Open Roles</p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-5 warm-shadow">
            <Building2 className="h-5 w-5 text-teak" aria-hidden="true" />
            <p className="mt-3 font-serif text-3xl font-bold text-walnut tabular-nums">
              {departments.length}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-walnut-muted">Craft Departments</p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-5 warm-shadow">
            <MapPin className="h-5 w-5 text-teak" aria-hidden="true" />
            <p className="mt-3 font-serif text-3xl font-bold text-walnut tabular-nums">
              {activeCities}
            </p>
            <p className="mt-0.5 text-xs font-semibold text-walnut-muted">Hiring Cities</p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-5 warm-shadow">
            <Award className="h-5 w-5 text-teak" aria-hidden="true" />
            <p className="mt-3 font-serif text-3xl font-bold text-walnut">Direct</p>
            <p className="mt-0.5 text-xs font-semibold text-walnut-muted">Zero Agency Fees</p>
          </div>
        </div>
      </section>

      {/* Featured Opportunities */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-cream-border pb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">
              Featured Openings
            </p>
            <h2 className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut">
              Latest Roles at {siteSettings.brandName}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('jobs')}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-teak hover:text-teak-hover transition-colors cursor-pointer"
          >
            <span>View all positions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredJobs.map((job) => (
            <article
              key={job.id}
              className="h-full flex flex-col rounded-xl border border-cream-border bg-cream-surface/55 p-5 warm-shadow transition-all hover:warm-shadow-hover hover:border-teak/40"
            >
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.08em]">
                <span className="text-teak truncate">{job.department}</span>
                <span className="rounded bg-cream border border-cream-border px-2 py-0.5 text-walnut shrink-0">
                  {job.type}
                </span>
              </div>
              <h3 className="mt-2.5 font-serif text-xl font-bold text-walnut leading-snug">
                {job.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm leading-relaxed text-walnut-muted">
                {job.summary}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-walnut-soft">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                  {job.city}
                </span>
                <span>·</span>
                <span>{job.experience}</span>
                <span>·</span>
                <span className="font-semibold text-walnut">{job.salary}</span>
              </div>

              <div className="mt-auto pt-5">
                <button
                  type="button"
                  onClick={() => onApplyJob(job)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-xs sm:text-sm font-bold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Build With Us + Department Shortcuts */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-cream-border bg-walnut text-cream p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-amber">
              Our Craftsmanship Standard
            </p>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold leading-tight">
              A Workplace Built on Respect, Fair Pay & Master Skill
            </h2>
            <p className="text-sm leading-relaxed text-amber-soft/90">
              Every bed, dining table, and carved pooja mandir leaves our Tetulmari workshop bearing
              a master karigar’s signature. Join a team that values seasoned timber, safe tools, and
              long-term growth.
            </p>
            <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold text-amber-soft">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-amber" aria-hidden="true" />
                Safe Modern Workshop
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="h-4 w-4 text-amber" aria-hidden="true" />
                Monthly On-Time Pay
              </span>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {departments.slice(0, 4).map((dept) => (
              <button
                key={dept.id}
                type="button"
                onClick={() => onSelectDepartment(dept.name)}
                className="rounded-xl border border-cream/15 bg-walnut-soft/80 p-4 text-left transition-colors hover:bg-teak hover:border-teak cursor-pointer group"
              >
                <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-amber group-hover:text-cream/90">
                  {dept.shortTag}
                </p>
                <p className="mt-1 font-serif text-base font-bold text-cream leading-snug">
                  {dept.name}
                </p>
                <p className="mt-1.5 text-[11px] text-amber-soft/80 group-hover:text-cream/90">
                  View open roles →
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
