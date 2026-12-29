import {
  ArrowLeft,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Edit3,
  FileText,
  Lock,
  MapPin,
  Plus,
  RotateCcw,
  Save,
  Settings,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import {
  ApplicationStatus,
  JobListing,
  JobType,
  PortalSiteSettings,
  usePortal,
} from '../context/PortalContext';

interface PortalAdminPageProps {
  onBackToSite: () => void;
  onLogout: () => void;
}

type AdminTab = 'jobs' | 'applications' | 'settings';

const JOB_TYPES: JobType[] = ['Full-time', 'Workshop', 'On-Site', 'Contract'];
const APP_STATUSES: ApplicationStatus[] = ['New', 'Shortlisted', 'Reviewed', 'Rejected'];

interface JobFormState {
  title: string;
  department: string;
  city: string;
  type: JobType;
  salary: string;
  experience: string;
  summary: string;
  requirements: string;
}

const EMPTY_JOB_FORM: JobFormState = {
  title: '',
  department: 'Master Carpentry & Joinery',
  city: 'Dhanbad',
  type: 'Full-time',
  salary: '₹22,000 – ₹30,000 / mo',
  experience: '2+ Years',
  summary: '',
  requirements: '',
};

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function PortalAdminPage({ onBackToSite, onLogout }: PortalAdminPageProps) {
  const {
    siteSettings,
    departments,
    jobs,
    applications,
    addJob,
    updateJob,
    deleteJob,
    resetJobs,
    updateApplicationStatus,
    deleteApplication,
    updateSiteSettings,
    resetSiteSettings,
  } = usePortal();

  const [activeTab, setActiveTab] = useState<AdminTab>('jobs');

  // Manage Jobs state
  const [showAddJob, setShowAddJob] = useState(false);
  const [addForm, setAddForm] = useState<JobFormState>(EMPTY_JOB_FORM);
  const [addError, setAddError] = useState<string | null>(null);
  const [editingJobId, setEditingJobId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<JobFormState>(EMPTY_JOB_FORM);
  const [confirmDeleteJobId, setConfirmDeleteJobId] = useState<string | null>(null);
  const [confirmResetJobs, setConfirmResetJobs] = useState(false);

  // Applications state
  const [confirmDeleteAppId, setConfirmDeleteAppId] = useState<string | null>(null);

  // Site Settings form state
  const [settingsDraft, setSettingsDraft] = useState<PortalSiteSettings>(siteSettings);
  const [settingsSavedMsg, setSettingsSavedMsg] = useState<string | null>(null);
  const [jobToast, setJobToast] = useState<string | null>(null);

  useEffect(() => {
    setSettingsDraft(siteSettings);
  }, [siteSettings]);

  // Auto-hide green save confirmation after 3 seconds
  useEffect(() => {
    if (!settingsSavedMsg) return;
    const timer = window.setTimeout(() => setSettingsSavedMsg(null), 3000);
    return () => window.clearTimeout(timer);
  }, [settingsSavedMsg]);

  useEffect(() => {
    if (!jobToast) return;
    const timer = window.setTimeout(() => setJobToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [jobToast]);

  const activeCitiesCount = useMemo(() => {
    const citySet = new Set(jobs.map((j) => j.city.trim().toLowerCase()).filter(Boolean));
    return citySet.size;
  }, [jobs]);

  const handleAddJobSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (addForm.title.trim().length < 3) {
      setAddError('Please enter a job title (minimum 3 characters).');
      return;
    }
    if (!addForm.city.trim()) {
      setAddError('Please enter a city.');
      return;
    }
    setAddError(null);
    addJob({
      title: addForm.title,
      department: addForm.department,
      city: addForm.city,
      type: addForm.type,
      salary: addForm.salary || 'Negotiable',
      experience: addForm.experience || '1+ Years',
      summary: addForm.summary || `Open role in ${addForm.department}.`,
      requirements: addForm.requirements || 'Relevant experience in woodworking or client service.',
    });
    setAddForm(EMPTY_JOB_FORM);
    setShowAddJob(false);
    setJobToast('New job added successfully!');
  };

  const beginEditJob = (job: JobListing) => {
    setEditingJobId(job.id);
    setConfirmDeleteJobId(null);
    setEditForm({
      title: job.title,
      department: job.department,
      city: job.city,
      type: job.type,
      salary: job.salary,
      experience: job.experience,
      summary: job.summary,
      requirements: job.requirements,
    });
  };

  const handleSaveEditJob = (id: string) => {
    if (!editForm.title.trim() || !editForm.city.trim()) return;
    updateJob(id, editForm);
    setEditingJobId(null);
    setJobToast('Job updated successfully!');
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateSiteSettings({
      brandName: settingsDraft.brandName.trim() || 'Dhanbad Woodcraft',
      logoUrl: settingsDraft.logoUrl.trim() || '/assets/aistudio/dw_e29efd09.png',
      heroHeadline: settingsDraft.heroHeadline.trim(),
      heroSubheadline: settingsDraft.heroSubheadline.trim(),
      reelBannerTitle: settingsDraft.reelBannerTitle.trim(),
      reelBannerYear: settingsDraft.reelBannerYear.trim(),
      contactEmail: settingsDraft.contactEmail.trim(),
      contactPhone: settingsDraft.contactPhone.trim(),
      contactAddress: settingsDraft.contactAddress.trim(),
      disclaimerNote: settingsDraft.disclaimerNote.trim(),
    });
    setSettingsSavedMsg('Changes saved successfully!');
  };

  const handleResetSettings = () => {
    resetSiteSettings();
    setSettingsSavedMsg('Changes saved successfully!');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
      {/* Top Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cream-border pb-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak flex items-center gap-1.5">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            Protected Owner Console
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-walnut">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Live Website
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="inline-flex items-center gap-1.5 rounded-lg bg-walnut px-4 py-2 text-xs font-bold uppercase tracking-[0.06em] text-cream hover:bg-walnut-soft transition-colors cursor-pointer"
          >
            <Lock className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            Logout / Lock Admin
          </button>
        </div>
      </div>

      {/* 4 Overview Stats Cards */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-5 warm-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-walnut-muted">Total Open Jobs</span>
            <Briefcase className="h-4 w-4 text-teak" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-walnut tabular-nums">
            {jobs.length}
          </p>
        </div>

        <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-5 warm-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-walnut-muted">Total Departments</span>
            <Building2 className="h-4 w-4 text-teak" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-walnut tabular-nums">
            {departments.length}
          </p>
        </div>

        <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-5 warm-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-walnut-muted">
              Total Applications Received
            </span>
            <Users className="h-4 w-4 text-teak" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-walnut tabular-nums">
            {applications.length}
          </p>
        </div>

        <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-5 warm-shadow">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-walnut-muted">Active Cities</span>
            <MapPin className="h-4 w-4 text-teak" aria-hidden="true" />
          </div>
          <p className="mt-2 font-serif text-3xl font-bold text-walnut tabular-nums">
            {activeCitiesCount}
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Admin dashboard tabs"
        className="mt-8 flex flex-wrap items-center gap-2 border-b border-cream-border pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'jobs'}
          onClick={() => setActiveTab('jobs')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'jobs'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface border border-cream-border text-walnut-soft hover:bg-cream-deep/60'
          }`}
        >
          <Briefcase className="h-4 w-4" aria-hidden="true" />
          <span>Manage Jobs ({jobs.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'applications'}
          onClick={() => setActiveTab('applications')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'applications'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface border border-cream-border text-walnut-soft hover:bg-cream-deep/60'
          }`}
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Applications / Inquiries ({applications.length})</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface border border-cream-border text-walnut-soft hover:bg-cream-deep/60'
          }`}
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
          <span>Site Settings</span>
        </button>
      </div>

      {/* Inline Toast Feedback */}
      {jobToast && (
        <div
          role="status"
          className="mt-5 flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{jobToast}</span>
        </div>
      )}

      {/* ==================== MANAGE JOBS TAB ==================== */}
      {activeTab === 'jobs' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setShowAddJob((prev) => !prev);
                setAddError(null);
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-xs sm:text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
            >
              {showAddJob ? (
                <>
                  <X className="h-4 w-4" aria-hidden="true" />
                  Close Add Form
                </>
              ) : (
                <>
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Add New Job
                </>
              )}
            </button>

            {confirmResetJobs ? (
              <div className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs">
                <span className="font-semibold text-red-700">Reset all default jobs?</span>
                <button
                  type="button"
                  onClick={() => {
                    resetJobs();
                    setConfirmResetJobs(false);
                    setEditingJobId(null);
                    setJobToast('Jobs restored to default listings.');
                  }}
                  className="rounded bg-red-700 px-2.5 py-1 font-semibold text-cream cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmResetJobs(false)}
                  className="rounded border border-cream-border bg-cream px-2 py-1 text-walnut cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmResetJobs(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default Jobs
              </button>
            )}
          </div>

          {showAddJob && (
            <form
              onSubmit={handleAddJobSubmit}
              className="rounded-xl border border-teak/40 bg-cream-surface/75 p-5 sm:p-6 space-y-4 warm-shadow"
            >
              <h2 className="font-serif text-xl font-bold text-walnut">Add New Job Opening</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">
                    Job Title *
                  </label>
                  <input
                    type="text"
                    value={addForm.title}
                    onChange={(e) => setAddForm({ ...addForm, title: e.target.value })}
                    placeholder="e.g., CNC Wood Router Operator"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">
                    Department *
                  </label>
                  <select
                    value={addForm.department}
                    onChange={(e) => setAddForm({ ...addForm, department: e.target.value })}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                  >
                    {departments.map((d) => (
                      <option key={d.id} value={d.name}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">City *</label>
                  <input
                    type="text"
                    value={addForm.city}
                    onChange={(e) => setAddForm({ ...addForm, city: e.target.value })}
                    placeholder="e.g., Dhanbad"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">Type</label>
                  <select
                    value={addForm.type}
                    onChange={(e) => setAddForm({ ...addForm, type: e.target.value as JobType })}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                  >
                    {JOB_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">Salary</label>
                  <input
                    type="text"
                    value={addForm.salary}
                    onChange={(e) => setAddForm({ ...addForm, salary: e.target.value })}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-walnut mb-1">
                    Experience
                  </label>
                  <input
                    type="text"
                    value={addForm.experience}
                    onChange={(e) => setAddForm({ ...addForm, experience: e.target.value })}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2 lg:col-span-3">
                  <label className="block text-xs font-semibold text-walnut mb-1">
                    Role Summary
                  </label>
                  <textarea
                    rows={2}
                    value={addForm.summary}
                    onChange={(e) => setAddForm({ ...addForm, summary: e.target.value })}
                    placeholder="Brief description of responsibilities..."
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
              </div>

              {addError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700"
                >
                  {addError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-walnut px-5 py-2.5 text-sm font-semibold text-cream hover:bg-walnut-soft cursor-pointer"
              >
                <Plus className="h-4 w-4 text-amber" aria-hidden="true" />
                Publish Job
              </button>
            </form>
          )}

          <div className="space-y-3">
            {jobs.map((job) => {
              const isEditing = editingJobId === job.id;
              const isConfirmDelete = confirmDeleteJobId === job.id;
              return (
                <div
                  key={job.id}
                  className="rounded-xl border border-cream-border bg-cream-surface/55 p-4 sm:p-5"
                >
                  {isEditing ? (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        <input
                          type="text"
                          value={editForm.title}
                          onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          placeholder="Job Title"
                        />
                        <select
                          value={editForm.department}
                          onChange={(e) => setEditForm({ ...editForm, department: e.target.value })}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                        >
                          {departments.map((d) => (
                            <option key={d.id} value={d.name}>
                              {d.name}
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={editForm.city}
                          onChange={(e) => setEditForm({ ...editForm, city: e.target.value })}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          placeholder="City"
                        />
                        <input
                          type="text"
                          value={editForm.salary}
                          onChange={(e) => setEditForm({ ...editForm, salary: e.target.value })}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          placeholder="Salary"
                        />
                        <input
                          type="text"
                          value={editForm.experience}
                          onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          placeholder="Experience"
                        />
                        <select
                          value={editForm.type}
                          onChange={(e) =>
                            setEditForm({ ...editForm, type: e.target.value as JobType })
                          }
                          className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                        >
                          {JOB_TYPES.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleSaveEditJob(job.id)}
                          className="inline-flex items-center gap-1 rounded-lg bg-teak px-3.5 py-1.5 text-xs font-semibold text-cream hover:bg-teak-hover cursor-pointer"
                        >
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Save
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingJobId(null)}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-1.5 text-xs font-medium text-walnut cursor-pointer"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-walnut-muted">
                          <span className="font-semibold text-teak">{job.department}</span>
                          <span>·</span>
                          <span>{job.city}</span>
                          <span>·</span>
                          <span>{job.type}</span>
                          <span>·</span>
                          <span>{job.experience}</span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-bold text-walnut">
                          {job.title}
                        </h3>
                        <p className="text-xs font-medium text-walnut-soft">{job.salary}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => beginEditJob(job)}
                          className="inline-flex items-center gap-1 rounded-lg border border-walnut/25 bg-cream px-3 py-1.5 text-xs font-semibold text-walnut hover:bg-cream-deep/60 cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                          Edit
                        </button>

                        {isConfirmDelete ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                deleteJob(job.id);
                                setConfirmDeleteJobId(null);
                                setJobToast('Job removed successfully!');
                              }}
                              className="rounded-lg bg-red-700 px-2.5 py-1.5 text-xs font-semibold text-cream cursor-pointer"
                            >
                              Confirm Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteJobId(null)}
                              className="rounded-lg border border-cream-border bg-cream px-2 py-1.5 text-xs text-walnut cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteJobId(job.id)}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-cream transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== APPLICATIONS / INQUIRIES TAB ==================== */}
      {activeTab === 'applications' && (
        <div className="mt-6">
          {applications.length === 0 ? (
            <div className="rounded-xl border border-cream-border bg-cream-surface/55 p-12 text-center">
              <FileText className="mx-auto h-8 w-8 text-walnut-subtle" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-xl font-semibold text-walnut">
                No applications or inquiries received yet
              </h2>
              <p className="mt-1.5 text-xs sm:text-sm text-walnut-muted">
                Every Apply Now submission and Contact page inquiry is automatically stored here.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {applications.map((app) => {
                const isConfirmDelete = confirmDeleteAppId === app.id;
                return (
                  <div
                    key={app.id}
                    className="rounded-xl border border-cream-border bg-cream-surface/60 p-5 space-y-3"
                  >
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-cream-border/80 pb-3">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-teak">
                          {app.kind === 'application' ? 'Job Application' : 'Contact Inquiry'} ·{' '}
                          {app.id} · {formatShortDate(app.createdAt)}
                        </p>
                        <h3 className="mt-0.5 font-serif text-lg font-bold text-walnut">
                          {app.candidateName}
                        </h3>
                        <p className="text-xs font-medium text-walnut-soft">{app.jobTitle}</p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <label htmlFor={`status-${app.id}`} className="sr-only">
                          Application Status
                        </label>
                        <select
                          id={`status-${app.id}`}
                          value={app.status}
                          onChange={(e) => {
                            updateApplicationStatus(app.id, e.target.value as ApplicationStatus);
                            setJobToast(`Updated status for ${app.candidateName}.`);
                          }}
                          className="rounded-lg border border-cream-border bg-cream px-3 py-1.5 text-xs font-bold text-walnut focus:border-teak focus:outline-none cursor-pointer"
                        >
                          {APP_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>

                        {isConfirmDelete ? (
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                deleteApplication(app.id);
                                setConfirmDeleteAppId(null);
                              }}
                              className="rounded-lg bg-red-700 px-2.5 py-1.5 text-xs font-semibold text-cream cursor-pointer"
                            >
                              Delete
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteAppId(null)}
                              className="rounded-lg border border-cream-border bg-cream px-2 py-1.5 text-xs text-walnut cursor-pointer"
                            >
                              No
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteAppId(app.id)}
                            aria-label={`Delete entry from ${app.candidateName}`}
                            className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-cream transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Delete
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                      <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                        <span className="text-[10px] font-bold uppercase text-walnut-muted">
                          Email
                        </span>
                        <p className="mt-0.5 font-medium text-walnut break-all">{app.email}</p>
                      </div>
                      <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                        <span className="text-[10px] font-bold uppercase text-walnut-muted">
                          Phone
                        </span>
                        <p className="mt-0.5 font-medium text-walnut tabular-nums">{app.phone}</p>
                      </div>
                      <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                        <span className="text-[10px] font-bold uppercase text-walnut-muted">
                          Qualification & City
                        </span>
                        <p className="mt-0.5 font-medium text-walnut">
                          {app.qualification} · {app.city}
                        </p>
                      </div>
                      <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                        <span className="text-[10px] font-bold uppercase text-walnut-muted">
                          Resume File
                        </span>
                        <p className="mt-0.5 font-medium text-walnut truncate">
                          {app.resumeFilename}
                        </p>
                      </div>
                    </div>

                    {app.message && (
                      <p className="rounded-lg bg-cream border border-cream-border px-3 py-2 text-xs text-walnut-soft">
                        <span className="font-semibold text-walnut">Message: </span>
                        {app.message}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== SITE SETTINGS TAB ==================== */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="mt-6 max-w-4xl space-y-6">
          <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-6 space-y-5">
            <h2 className="font-serif text-xl font-bold text-walnut">
              Branding, Banner & Contact Settings
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="set-brand"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Navbar Brand Text
                </label>
                <input
                  id="set-brand"
                  type="text"
                  value={settingsDraft.brandName}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, brandName: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-logo"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Navbar Logo URL
                </label>
                <input
                  id="set-logo"
                  type="text"
                  value={settingsDraft.logoUrl}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, logoUrl: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="set-headline"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Hero Headline
                </label>
                <input
                  id="set-headline"
                  type="text"
                  value={settingsDraft.heroHeadline}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroHeadline: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="set-subheadline"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Hero Subheadline
                </label>
                <textarea
                  id="set-subheadline"
                  rows={2}
                  value={settingsDraft.heroSubheadline}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, heroSubheadline: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-banner-title"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Reel / Banner Title
                </label>
                <input
                  id="set-banner-title"
                  type="text"
                  value={settingsDraft.reelBannerTitle}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, reelBannerTitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-banner-year"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Banner Year (e.g., 2026 / 2027)
                </label>
                <input
                  id="set-banner-year"
                  type="text"
                  value={settingsDraft.reelBannerYear}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, reelBannerYear: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-email"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Contact Email
                </label>
                <input
                  id="set-email"
                  type="email"
                  value={settingsDraft.contactEmail}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, contactEmail: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="set-phone"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Contact Phone
                </label>
                <input
                  id="set-phone"
                  type="text"
                  value={settingsDraft.contactPhone}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, contactPhone: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="set-disclaimer"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Demo Disclaimer Note
                </label>
                <textarea
                  id="set-disclaimer"
                  rows={2}
                  value={settingsDraft.disclaimerNote}
                  onChange={(e) =>
                    setSettingsDraft({ ...settingsDraft, disclaimerNote: e.target.value })
                  }
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>
            </div>

            {settingsSavedMsg && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-800"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{settingsSavedMsg}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-cream-border">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-teak px-6 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Changes
              </button>

              <button
                type="button"
                onClick={handleResetSettings}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-4 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset to Default
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
