import { ArrowRight, Briefcase, MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { JobListing, usePortal } from '../context/PortalContext';

interface PortalJobsPageProps {
  selectedDepartment: string;
  searchQuery: string;
  onDepartmentChange: (department: string) => void;
  onSearchChange: (query: string) => void;
  onApplyJob: (job: JobListing) => void;
}

export function PortalJobsPage({
  selectedDepartment,
  searchQuery,
  onDepartmentChange,
  onSearchChange,
  onApplyJob,
}: PortalJobsPageProps) {
  const { jobs, departments } = usePortal();
  const [selectedCity, setSelectedCity] = useState<string>('ALL');

  const cities = useMemo(() => {
    const unique = Array.from(new Set(jobs.map((j) => j.city.trim()).filter(Boolean)));
    unique.sort();
    return unique;
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      const matchDept = selectedDepartment === 'ALL' || job.department === selectedDepartment;
      const matchCity = selectedCity === 'ALL' || job.city === selectedCity;
      const matchQuery =
        !q ||
        job.title.toLowerCase().includes(q) ||
        job.department.toLowerCase().includes(q) ||
        job.city.toLowerCase().includes(q) ||
        job.summary.toLowerCase().includes(q) ||
        job.requirements.toLowerCase().includes(q);
      return matchDept && matchCity && matchQuery;
    });
  }, [jobs, selectedDepartment, selectedCity, searchQuery]);

  const hasActiveFilters =
    selectedDepartment !== 'ALL' || selectedCity !== 'ALL' || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    onDepartmentChange('ALL');
    onSearchChange('');
    setSelectedCity('ALL');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cream-border pb-6">
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">
            Careers & Openings
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-walnut leading-tight">
            Open Positions
          </h1>
          <p className="text-sm sm:text-base text-walnut-muted">
            Showing <span className="font-bold text-walnut tabular-nums">{filteredJobs.length}</span>{' '}
            of <span className="font-bold text-walnut tabular-nums">{jobs.length}</span> available
            roles.
          </p>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream-surface px-4 py-2 text-xs font-bold text-walnut hover:border-teak hover:text-teak transition-colors cursor-pointer self-start md:self-auto"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>

      {/* Search & Filter Bar */}
      <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-4 sm:p-5 warm-shadow">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut-subtle"
              aria-hidden="true"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search title, skill, or city..."
              aria-label="Filter jobs by keyword"
              className="w-full rounded-lg border border-cream-border bg-cream pl-10 pr-4 py-2.5 text-sm text-walnut placeholder:text-walnut-subtle focus:border-teak focus:outline-none"
            />
          </div>

          <div className="md:col-span-4 relative">
            <SlidersHorizontal
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut-subtle"
              aria-hidden="true"
            />
            <select
              value={selectedDepartment}
              onChange={(e) => onDepartmentChange(e.target.value)}
              aria-label="Filter jobs by department"
              className="w-full rounded-lg border border-cream-border bg-cream pl-10 pr-3 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Departments ({jobs.length})</option>
              {departments.map((dept) => (
                <option key={dept.id} value={dept.name}>
                  {dept.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3 relative">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut-subtle"
              aria-hidden="true"
            />
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              aria-label="Filter jobs by city"
              className="w-full rounded-lg border border-cream-border bg-cream pl-10 pr-3 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
            >
              <option value="ALL">All Cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Job Cards Grid (h-full flex flex-col with mt-auto bottom alignment) */}
      {filteredJobs.length === 0 ? (
        <div className="rounded-2xl border border-cream-border bg-cream-surface/55 p-12 text-center space-y-3">
          <Briefcase className="mx-auto h-9 w-9 text-walnut-subtle" aria-hidden="true" />
          <h2 className="font-serif text-2xl font-bold text-walnut">
            No matching positions found
          </h2>
          <p className="text-sm text-walnut-muted max-w-md mx-auto">
            Try clearing your search keyword or switching to another department or city.
          </p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-2 inline-flex items-center gap-2 rounded-lg bg-walnut px-5 py-2.5 text-xs font-bold uppercase tracking-[0.06em] text-cream hover:bg-walnut-soft cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Show All Jobs</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="h-full flex flex-col rounded-2xl border border-cream-border bg-cream-surface/55 p-6 warm-shadow transition-all hover:warm-shadow-hover hover:border-teak/45"
            >
              <div className="flex items-start justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.08em]">
                <span className="text-teak leading-snug">{job.department}</span>
                <span className="rounded border border-cream-border bg-cream px-2 py-0.5 text-walnut shrink-0">
                  {job.type}
                </span>
              </div>

              <h2 className="mt-2.5 font-serif text-xl font-bold text-walnut leading-snug">
                {job.title}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-walnut-muted">{job.summary}</p>

              <p className="mt-3 rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs leading-relaxed text-walnut-soft">
                <span className="font-bold text-walnut">Key Skill: </span>
                {job.requirements}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-walnut-soft">
                <span className="inline-flex items-center gap-1 font-medium">
                  <MapPin className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                  {job.city}
                </span>
                <span>·</span>
                <span>{job.experience}</span>
                <span>·</span>
                <span className="font-bold text-walnut">{job.salary}</span>
              </div>

              <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                <span className="text-[11px] font-medium text-walnut-subtle">
                  Posted {job.postedDate}
                </span>
                <button
                  type="button"
                  onClick={() => onApplyJob(job)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-teak px-4 py-2.5 text-xs sm:text-sm font-bold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
