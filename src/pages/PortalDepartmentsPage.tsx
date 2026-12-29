import { ArrowRight, MapPin } from 'lucide-react';
import React, { useMemo } from 'react';
import { usePortal } from '../context/PortalContext';

interface PortalDepartmentsPageProps {
  onSelectDepartment: (departmentName: string) => void;
}

export function PortalDepartmentsPage({ onSelectDepartment }: PortalDepartmentsPageProps) {
  const { departments, jobs, siteSettings } = usePortal();

  const openCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const dept of departments) {
      map[dept.name] = 0;
    }
    for (const job of jobs) {
      map[job.department] = (map[job.department] || 0) + 1;
    }
    return map;
  }, [departments, jobs]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-3xl space-y-3 border-b border-cream-border pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">
          {siteSettings.brandName} Teams
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-walnut leading-tight">
          Explore Our {departments.length} Departments
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-walnut-muted">
          Click any department card below to view and filter matching openings on the Open Jobs
          page.
        </p>
      </div>

      {/* 6 Clickable Department Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => {
          const count = openCounts[dept.name] ?? 0;
          return (
            <button
              key={dept.id}
              type="button"
              onClick={() => onSelectDepartment(dept.name)}
              className="group h-full flex flex-col rounded-2xl border border-cream-border bg-cream-surface/60 p-6 text-left warm-shadow transition-all hover:border-teak/60 hover:bg-cream hover:warm-shadow-hover cursor-pointer"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-teak">
                  {dept.shortTag}
                </span>
                <span className="rounded-md border border-cream-border bg-cream px-2.5 py-1 text-xs font-bold text-walnut tabular-nums">
                  {count} {count === 1 ? 'Role' : 'Roles'}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-xl sm:text-2xl font-bold text-walnut group-hover:text-teak transition-colors leading-snug">
                {dept.name}
              </h2>

              <p className="mt-2.5 text-sm leading-relaxed text-walnut-muted">
                {dept.description}
              </p>

              <div className="mt-auto pt-5 border-t border-cream-border/80 w-full flex items-center justify-between gap-2 text-xs font-semibold text-walnut-soft">
                <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
                  <MapPin className="h-3.5 w-3.5 text-teak shrink-0" aria-hidden="true" />
                  <span className="truncate">{dept.locationSummary}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-bold text-teak whitespace-nowrap shrink-0 group-hover:translate-x-0.5 transition-transform">
                  <span>View Jobs</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
