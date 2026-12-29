import { CheckCircle2, Upload, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { JobListing, usePortal } from '../context/PortalContext';

interface ApplyJobModalProps {
  job: JobListing | null;
  onClose: () => void;
}

export function ApplyJobModal({ job, onClose }: ApplyJobModalProps) {
  const { addApplication } = usePortal();

  const [candidateName, setCandidateName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [qualification, setQualification] = useState('');
  const [city, setCity] = useState('');
  const [resumeFilename, setResumeFilename] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!job) return;
    setCandidateName('');
    setEmail('');
    setPhone('');
    setQualification('');
    setCity(job.city);
    setResumeFilename('');
    setError(null);
    setSubmittedRef(null);
  }, [job]);

  useEffect(() => {
    if (!job) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [job, onClose]);

  if (!job) return null;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setResumeFilename(file.name);
      setError(null);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (candidateName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (qualification.trim().length < 2) {
      setError('Please enter your qualification or carpentry experience.');
      return;
    }
    if (city.trim().length < 2) {
      setError('Please enter your city.');
      return;
    }

    setError(null);
    const saved = addApplication({
      kind: 'application',
      candidateName: candidateName.trim(),
      jobTitle: job.title,
      email: email.trim(),
      phone: phone.trim(),
      qualification: qualification.trim(),
      city: city.trim(),
      resumeFilename: resumeFilename.trim() || 'Not attached',
    });
    setSubmittedRef(saved.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Apply for ${job.title}`}
    >
      <button
        type="button"
        aria-label="Close application modal backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-walnut/55 backdrop-blur-[2px] cursor-default"
      />

      <div className="relative z-10 w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-xl border border-cream-border bg-cream warm-shadow">
        <div className="flex items-start justify-between gap-3 border-b border-cream-border bg-walnut px-5 py-4 text-cream">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-amber-soft">
              {job.department} · {job.city}
            </p>
            <h2 className="mt-0.5 font-serif text-lg sm:text-xl font-bold leading-snug">
              Apply for {job.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="rounded-lg p-1.5 text-cream/80 hover:bg-walnut-soft hover:text-cream cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          {submittedRef ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 space-y-4 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
              <div>
                <h3 className="font-serif text-xl font-bold text-emerald-900">
                  Application Submitted Successfully!
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm text-emerald-800 leading-relaxed">
                  Reference <span className="font-bold tabular-nums">{submittedRef}</span> has been
                  saved for <span className="font-semibold">{job.title}</span>. Our hiring desk
                  will review your details shortly.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-lg bg-walnut px-5 py-2.5 text-xs sm:text-sm font-semibold text-cream hover:bg-walnut-soft cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="apply-name"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Candidate Name *
                  </label>
                  <input
                    id="apply-name"
                    type="text"
                    value={candidateName}
                    onChange={(e) => {
                      setCandidateName(e.target.value);
                      setError(null);
                    }}
                    placeholder="e.g., Arjun Vishwakarma"
                    className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3 py-2 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="apply-phone"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="apply-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setError(null);
                    }}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:bg-cream focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="apply-email"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Email Address *
                </label>
                <input
                  id="apply-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError(null);
                  }}
                  placeholder="candidate@example.com"
                  className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3 py-2 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="apply-qual"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Qualification / Experience *
                  </label>
                  <input
                    id="apply-qual"
                    type="text"
                    value={qualification}
                    onChange={(e) => {
                      setQualification(e.target.value);
                      setError(null);
                    }}
                    placeholder="e.g., ITI / 5 Yrs Carpentry"
                    className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3 py-2 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="apply-city"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    City *
                  </label>
                  <input
                    id="apply-city"
                    type="text"
                    value={city}
                    onChange={(e) => {
                      setCity(e.target.value);
                      setError(null);
                    }}
                    placeholder="e.g., Dhanbad"
                    className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3 py-2 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="apply-resume"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Resume / Work Portfolio (PDF or Image)
                </label>
                <label
                  htmlFor="apply-resume"
                  className="flex cursor-pointer items-center justify-between gap-3 rounded-lg border border-dashed border-walnut/30 bg-cream-surface/50 px-3.5 py-2.5 text-xs text-walnut-soft hover:border-teak transition-colors"
                >
                  <span className="flex items-center gap-2 truncate">
                    <Upload className="h-4 w-4 text-teak shrink-0" aria-hidden="true" />
                    <span className="truncate">
                      {resumeFilename || 'Choose resume file (.pdf, .doc, .jpg)'}
                    </span>
                  </span>
                  <span className="font-semibold text-teak whitespace-nowrap shrink-0">
                    Browse
                  </span>
                </label>
                <input
                  id="apply-resume"
                  type="file"
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700"
                >
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-cream-border">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-cream-border bg-cream px-4 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-teak px-5 py-2.5 text-xs sm:text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
                >
                  Submit Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
