import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { BRAND } from '../data/brand';

export type ActivePage = 'home' | 'about' | 'departments' | 'jobs' | 'contact' | 'admin';

export type ApplicationStatus = 'New' | 'Shortlisted' | 'Reviewed' | 'Rejected';

export type JobType = 'Full-time' | 'On-Site' | 'Workshop' | 'Contract';

export interface PortalSiteSettings {
  brandName: string;
  logoUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  reelBannerTitle: string;
  reelBannerYear: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  disclaimerNote: string;
}

export interface DepartmentItem {
  id: string;
  name: string;
  shortTag: string;
  description: string;
  locationSummary: string;
}

export interface JobListing {
  id: string;
  title: string;
  department: string;
  city: string;
  type: JobType;
  salary: string;
  experience: string;
  summary: string;
  requirements: string;
  postedDate: string;
}

export interface ApplicationEntry {
  id: string;
  kind: 'application' | 'inquiry';
  candidateName: string;
  jobTitle: string;
  email: string;
  phone: string;
  qualification: string;
  city: string;
  resumeFilename: string;
  message?: string;
  status: ApplicationStatus;
  createdAt: string;
}

export const SETTINGS_KEY = 'dwc_portal_settings_v1';
export const JOBS_KEY = 'dwc_portal_jobs_v1';
export const APPLICATIONS_KEY = 'dwc_portal_applications_v1';

export const DEFAULT_SITE_SETTINGS: PortalSiteSettings = {
  brandName: BRAND.name,
  logoUrl: '/assets/aistudio/dw_e29efd09.png',
  heroHeadline: 'Build Your Career Crafting Solid Wood Furniture for Generations',
  heroSubheadline:
    'Join Dhanbad Woodcraft’s master karigars, timber specialists, designers, and showroom teams across Jharkhand.',
  reelBannerTitle: 'Annual Workshop & Craftsmanship Hiring Drive',
  reelBannerYear: '2026',
  contactEmail: BRAND.email,
  contactPhone: '+91 9576885600',
  contactAddress: BRAND.address,
  disclaimerNote:
    'Demo Mode: Applications, inquiries, and site edits are saved locally in your browser via localStorage for preview purposes.',
};

export const PORTAL_DEPARTMENTS: readonly DepartmentItem[] = [
  {
    id: 'carpentry',
    name: 'Master Carpentry & Joinery',
    shortTag: 'Workshop Core',
    description:
      'Mortise-and-tenon solid wood beds, dining tables, wardrobes, and structural Sheesham & Teak framing.',
    locationSummary: 'Tetulmari Workshop · Dhanbad',
  },
  {
    id: 'carving',
    name: 'Carving & Pooja Mandir Craft',
    shortTag: 'Heritage Art',
    description:
      'Hand-chiseled floral motifs, lattice jaali panels, temple shikhars, and bespoke brass inlay detailing.',
    locationSummary: 'Dhanbad & Bokaro',
  },
  {
    id: 'finishing',
    name: 'Polish, Finishing & Upholstery',
    shortTag: 'Surface Craft',
    description:
      '4-coat Asian Paints PU & Melamine polishing, hand-rubbed wax finishes, and sofa cushioning.',
    locationSummary: 'Tetulmari Workshop · Dhanbad',
  },
  {
    id: 'timber',
    name: 'Timber Seasoning & Quality',
    shortTag: 'QA & Grading',
    description:
      'Moisture testing, Grade A+ Burma Teak & Sheesham inspection, heartwood selection, and warranty checks.',
    locationSummary: 'Dhanbad Timber Yard',
  },
  {
    id: 'onsite',
    name: 'Modular Kitchen & Site Fitting',
    shortTag: 'Field Teams',
    description:
      'On-site measurement, modular cabinetry installation, soft-close Hettich hardware, and main door fitting.',
    locationSummary: 'Dhanbad · Ranchi · Bokaro',
  },
  {
    id: 'showroom',
    name: 'Showroom, Design & Logistics',
    shortTag: 'Client Desk',
    description:
      'Customer consultations, custom CAD sizing quotes, WhatsApp order coordination, and padded delivery.',
    locationSummary: 'Dhanbad · Jamshedpur · Ranchi',
  },
];

export const DEFAULT_JOBS: JobListing[] = [
  {
    id: 'job-01',
    title: 'Senior Solid-Wood Carpenter (Mistri)',
    department: 'Master Carpentry & Joinery',
    city: 'Dhanbad',
    type: 'Workshop',
    salary: '₹28,000 – ₹40,000 / mo',
    experience: '5+ Years',
    summary:
      'Lead construction of king beds, solid dining tables, and heirloom wardrobes using seasoned Sheesham and CP Sagwan.',
    requirements: 'Strong command of mortise-and-tenon joinery, hand planes, and Fevicol Marine lamination.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-02',
    title: 'Traditional Wood Carving Artisan',
    department: 'Carving & Pooja Mandir Craft',
    city: 'Dhanbad',
    type: 'Workshop',
    salary: '₹24,000 – ₹35,000 / mo',
    experience: '4+ Years',
    summary:
      'Hand-carve intricate jaali patterns, pillars, and shikhar domes for custom Pooja Mandirs and main teak doors.',
    requirements: 'Experience with fine gouges/chisels on Burma Teak and Sheesham panels.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-03',
    title: 'PU & Melamine Polish Specialist',
    department: 'Polish, Finishing & Upholstery',
    city: 'Dhanbad',
    type: 'Full-time',
    salary: '₹20,000 – ₹28,000 / mo',
    experience: '3+ Years',
    summary:
      'Deliver smooth 4-coat Honey Oak, Royal Walnut, and Natural Teak protective finishes inside our finishing bay.',
    requirements: 'Proficiency with spray guns, wood grain fillers, and matte/satin PU coats.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-04',
    title: 'Timber Grading & Moisture Inspector',
    department: 'Timber Seasoning & Quality',
    city: 'Bokaro',
    type: 'Full-time',
    salary: '₹22,000 – ₹30,000 / mo',
    experience: '3+ Years',
    summary:
      'Verify heartwood purity, calibrate kiln-seasoned moisture below 12%, and certify Grade A+/A/B stock before dispatch.',
    requirements: 'Knowledge of Indian hardwood species, digital moisture meters, and CFT calculation.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-05',
    title: 'Modular Kitchen Site Fitter',
    department: 'Modular Kitchen & Site Fitting',
    city: 'Ranchi',
    type: 'On-Site',
    salary: '₹25,000 – ₹34,000 / mo',
    experience: '3+ Years',
    summary:
      'Install BWP Marine Ply modular cabinets, SS 304 baskets, and Hettich soft-close channels at client homes.',
    requirements: 'Ability to read cabinet drawings, laser leveling, and clean on-site finishing.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-06',
    title: 'Showroom Sales & Order Advisor',
    department: 'Showroom, Design & Logistics',
    city: 'Dhanbad',
    type: 'Full-time',
    salary: '₹18,000 – ₹26,000 / mo',
    experience: '1–3 Years',
    summary:
      'Guide homeowners on wood grades, custom feet sizing, target budgets, and coordinate bookings on WhatsApp.',
    requirements: 'Fluent in Hindi & English with warm customer service attitude.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-07',
    title: 'Sofa Upholstery & Cushion Craftsman',
    department: 'Polish, Finishing & Upholstery',
    city: 'Bokaro',
    type: 'Contract',
    salary: '₹20,000 – ₹29,000 / mo',
    experience: '3+ Years',
    summary:
      'Tailor high-density foam seating, linen/velvet covers, and neat piping for L-shape and 3+2 solid-wood sofa sets.',
    requirements: 'Skilled in pattern cutting, heavy-duty stitching, and webbing tensioning.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-08',
    title: 'Custom Furniture Estimator (CAD / Measurements)',
    department: 'Showroom, Design & Logistics',
    city: 'Jamshedpur',
    type: 'Full-time',
    salary: '₹26,000 – ₹38,000 / mo',
    experience: '2+ Years',
    summary:
      'Translate room L×W×H measurements into accurate CFT timber estimates, drawings, and workshop cut-lists.',
    requirements: 'AutoCAD or SketchUp basics plus understanding of solid-wood carpentry.',
    postedDate: 'Dec 2026',
  },
  {
    id: 'job-09',
    title: 'Main Door & Frame Installation Lead',
    department: 'Modular Kitchen & Site Fitting',
    city: 'Dhanbad',
    type: 'On-Site',
    salary: '₹22,000 – ₹32,000 / mo',
    experience: '4+ Years',
    summary:
      'Lead accurate fitting of carved Burma Teak main doors, windows, brass hinges, and curtain pelmet hardware.',
    requirements: 'Precision chaukhat alignment and solid brass hardware mounting experience.',
    postedDate: 'Dec 2026',
  },
];

function safeGetItem(key: string): string | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key: string, value: string): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.setItem(key, value);
  } catch {
    // Gracefully ignore storage quota / privacy mode errors
  }
}

function safeParseJson<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function loadSettings(): PortalSiteSettings {
  const parsed = safeParseJson<Partial<PortalSiteSettings>>(safeGetItem(SETTINGS_KEY), {});
  return {
    brandName:
      typeof parsed.brandName === 'string' && parsed.brandName.trim()
        ? parsed.brandName.trim()
        : DEFAULT_SITE_SETTINGS.brandName,
    logoUrl:
      typeof parsed.logoUrl === 'string' && parsed.logoUrl.trim()
        ? parsed.logoUrl.trim()
        : DEFAULT_SITE_SETTINGS.logoUrl,
    heroHeadline:
      typeof parsed.heroHeadline === 'string' && parsed.heroHeadline.trim()
        ? parsed.heroHeadline.trim()
        : DEFAULT_SITE_SETTINGS.heroHeadline,
    heroSubheadline:
      typeof parsed.heroSubheadline === 'string' && parsed.heroSubheadline.trim()
        ? parsed.heroSubheadline.trim()
        : DEFAULT_SITE_SETTINGS.heroSubheadline,
    reelBannerTitle:
      typeof parsed.reelBannerTitle === 'string' && parsed.reelBannerTitle.trim()
        ? parsed.reelBannerTitle.trim()
        : DEFAULT_SITE_SETTINGS.reelBannerTitle,
    reelBannerYear:
      typeof parsed.reelBannerYear === 'string' && parsed.reelBannerYear.trim()
        ? parsed.reelBannerYear.trim()
        : DEFAULT_SITE_SETTINGS.reelBannerYear,
    contactEmail:
      typeof parsed.contactEmail === 'string' && parsed.contactEmail.trim()
        ? parsed.contactEmail.trim()
        : DEFAULT_SITE_SETTINGS.contactEmail,
    contactPhone:
      typeof parsed.contactPhone === 'string' && parsed.contactPhone.trim()
        ? parsed.contactPhone.trim()
        : DEFAULT_SITE_SETTINGS.contactPhone,
    contactAddress:
      typeof parsed.contactAddress === 'string' && parsed.contactAddress.trim()
        ? parsed.contactAddress.trim()
        : DEFAULT_SITE_SETTINGS.contactAddress,
    disclaimerNote:
      typeof parsed.disclaimerNote === 'string' && parsed.disclaimerNote.trim()
        ? parsed.disclaimerNote.trim()
        : DEFAULT_SITE_SETTINGS.disclaimerNote,
  };
}

function loadJobs(): JobListing[] {
  const parsed = safeParseJson<unknown>(safeGetItem(JOBS_KEY), null);
  if (!Array.isArray(parsed) || parsed.length === 0) return [...DEFAULT_JOBS];
  const valid = parsed.filter(
    (item): item is JobListing =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as JobListing).id === 'string' &&
      typeof (item as JobListing).title === 'string' &&
      typeof (item as JobListing).department === 'string'
  );
  return valid.length > 0 ? valid : [...DEFAULT_JOBS];
}

function loadApplications(): ApplicationEntry[] {
  const parsed = safeParseJson<unknown>(safeGetItem(APPLICATIONS_KEY), null);
  if (!Array.isArray(parsed)) return [];
  return parsed.filter(
    (item): item is ApplicationEntry =>
      Boolean(item) &&
      typeof item === 'object' &&
      typeof (item as ApplicationEntry).id === 'string' &&
      typeof (item as ApplicationEntry).candidateName === 'string'
  );
}

interface PortalContextValue {
  siteSettings: PortalSiteSettings;
  departments: readonly DepartmentItem[];
  jobs: JobListing[];
  applications: ApplicationEntry[];
  addJob: (input: Omit<JobListing, 'id' | 'postedDate'>) => void;
  updateJob: (id: string, updates: Partial<Omit<JobListing, 'id'>>) => void;
  deleteJob: (id: string) => void;
  resetJobs: () => void;
  addApplication: (input: Omit<ApplicationEntry, 'id' | 'status' | 'createdAt'>) => ApplicationEntry;
  updateApplicationStatus: (id: string, status: ApplicationStatus) => void;
  deleteApplication: (id: string) => void;
  updateSiteSettings: (updates: PortalSiteSettings) => void;
  resetSiteSettings: () => void;
}

const PortalContext = createContext<PortalContextValue | null>(null);

export function PortalProvider({ children }: { children: React.ReactNode }) {
  const [siteSettings, setSiteSettings] = useState<PortalSiteSettings>(() => loadSettings());
  const [jobs, setJobs] = useState<JobListing[]>(() => loadJobs());
  const [applications, setApplications] = useState<ApplicationEntry[]>(() => loadApplications());

  useEffect(() => {
    safeSetItem(SETTINGS_KEY, JSON.stringify(siteSettings));
  }, [siteSettings]);

  useEffect(() => {
    safeSetItem(JOBS_KEY, JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    safeSetItem(APPLICATIONS_KEY, JSON.stringify(applications));
  }, [applications]);

  const addJob = useCallback((input: Omit<JobListing, 'id' | 'postedDate'>) => {
    const nowLabel = new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      year: 'numeric',
    }).format(new Date());
    const created: JobListing = {
      ...input,
      id: `job-${Date.now()}`,
      title: input.title.trim(),
      city: input.city.trim(),
      salary: input.salary.trim(),
      experience: input.experience.trim(),
      summary: input.summary.trim(),
      requirements: input.requirements.trim(),
      postedDate: nowLabel,
    };
    setJobs((prev) => [created, ...prev]);
  }, []);

  const updateJob = useCallback((id: string, updates: Partial<Omit<JobListing, 'id'>>) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id
          ? {
              ...job,
              ...updates,
              title: updates.title !== undefined ? updates.title.trim() || job.title : job.title,
              city: updates.city !== undefined ? updates.city.trim() || job.city : job.city,
            }
          : job
      )
    );
  }, []);

  const deleteJob = useCallback((id: string) => {
    setJobs((prev) => prev.filter((job) => job.id !== id));
  }, []);

  const resetJobs = useCallback(() => {
    const fresh = [...DEFAULT_JOBS];
    setJobs(fresh);
    safeSetItem(JOBS_KEY, JSON.stringify(fresh));
  }, []);

  const addApplication = useCallback(
    (input: Omit<ApplicationEntry, 'id' | 'status' | 'createdAt'>): ApplicationEntry => {
      const created: ApplicationEntry = {
        ...input,
        id: `APP-${Date.now().toString().slice(-6)}`,
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      setApplications((prev) => [created, ...prev]);
      return created;
    },
    []
  );

  const updateApplicationStatus = useCallback((id: string, status: ApplicationStatus) => {
    setApplications((prev) =>
      prev.map((entry) => (entry.id === id ? { ...entry, status } : entry))
    );
  }, []);

  const deleteApplication = useCallback((id: string) => {
    setApplications((prev) => prev.filter((entry) => entry.id !== id));
  }, []);

  const updateSiteSettings = useCallback((updates: PortalSiteSettings) => {
    setSiteSettings(updates);
    safeSetItem(SETTINGS_KEY, JSON.stringify(updates));
  }, []);

  const resetSiteSettings = useCallback(() => {
    const fresh = { ...DEFAULT_SITE_SETTINGS };
    setSiteSettings(fresh);
    safeSetItem(SETTINGS_KEY, JSON.stringify(fresh));
  }, []);

  const value = useMemo<PortalContextValue>(
    () => ({
      siteSettings,
      departments: PORTAL_DEPARTMENTS,
      jobs,
      applications,
      addJob,
      updateJob,
      deleteJob,
      resetJobs,
      addApplication,
      updateApplicationStatus,
      deleteApplication,
      updateSiteSettings,
      resetSiteSettings,
    }),
    [
      siteSettings,
      jobs,
      applications,
      addJob,
      updateJob,
      deleteJob,
      resetJobs,
      addApplication,
      updateApplicationStatus,
      deleteApplication,
      updateSiteSettings,
      resetSiteSettings,
    ]
  );

  return <PortalContext.Provider value={value}>{children}</PortalContext.Provider>;
}

export function usePortal(): PortalContextValue {
  const ctx = useContext(PortalContext);
  if (!ctx) {
    throw new Error('usePortal must be used within a PortalProvider');
  }
  return ctx;
}
