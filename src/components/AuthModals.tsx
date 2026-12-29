import { CheckCircle2, Eye, EyeOff, Lock, User, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';

export type AuthModalTab = 'login' | 'register' | 'admin';

interface AuthModalProps {
  isOpen: boolean;
  initialTab: AuthModalTab;
  adminOnly?: boolean;
  onClose: () => void;
  onAdminLoginSuccess: () => void;
}

const VALID_ADMIN_USER = 'aashtha';
const VALID_ADMIN_PASS = 'aashtha123';

export function AuthModal({
  isOpen,
  initialTab,
  adminOnly = false,
  onClose,
  onAdminLoginSuccess,
}: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<AuthModalTab>(adminOnly ? 'admin' : initialTab);

  // Admin Login Form (Strictly empty by default, zero hints)
  const [adminUser, setAdminUser] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [showAdminPass, setShowAdminPass] = useState(false);
  const [adminError, setAdminError] = useState<string | null>(null);

  // Candidate Login / Register Demo State
  const [candName, setCandName] = useState('');
  const [candEmail, setCandEmail] = useState('');
  const [candPass, setCandPass] = useState('');
  const [showCandPass, setShowCandPass] = useState(false);
  const [candError, setCandError] = useState<string | null>(null);
  const [candSuccess, setCandSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setActiveTab(adminOnly ? 'admin' : initialTab);
    setAdminUser('');
    setAdminPass('');
    setShowAdminPass(false);
    setAdminError(null);
    setCandError(null);
    setCandSuccess(null);
  }, [isOpen, initialTab, adminOnly]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAdminSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminUser.trim() === VALID_ADMIN_USER && adminPass === VALID_ADMIN_PASS) {
      setAdminError(null);
      setAdminUser('');
      setAdminPass('');
      onAdminLoginSuccess();
    } else {
      setAdminError('Invalid username or password. Please try again.');
    }
  };

  const handleCandidateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeTab === 'register' && candName.trim().length < 2) {
      setCandError('Please enter your full name.');
      return;
    }
    if (!candEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candEmail.trim())) {
      setCandError('Please enter a valid email address.');
      return;
    }
    if (candPass.length < 4) {
      setCandError('Please enter your password (at least 4 characters).');
      return;
    }
    setCandError(null);
    setCandSuccess(
      activeTab === 'register'
        ? `Account created in demo mode for ${candName.trim()}. You can now apply for any open role.`
        : `Signed in successfully in demo mode as ${candEmail.trim()}.`
    );
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={activeTab === 'admin' ? 'Admin Login' : 'Account Access'}
    >
      <button
        type="button"
        aria-label="Close modal backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-walnut/55 backdrop-blur-[2px] cursor-default"
      />

      <div className="relative z-10 w-full max-w-md overflow-hidden rounded-xl border border-cream-border bg-cream warm-shadow">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-cream-border bg-walnut px-5 py-4 text-cream">
          <div className="flex items-center gap-2.5">
            {activeTab === 'admin' ? (
              <Lock className="h-5 w-5 text-amber" aria-hidden="true" />
            ) : (
              <User className="h-5 w-5 text-amber" aria-hidden="true" />
            )}
            <h2 className="font-serif text-lg font-bold">
              {activeTab === 'admin'
                ? 'Admin Login'
                : activeTab === 'register'
                  ? 'Candidate Register'
                  : 'Candidate Login'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close login modal"
            className="rounded-lg p-1.5 text-cream/80 hover:bg-walnut-soft hover:text-cream transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs (Hidden only when strictly triggered as standalone Admin Login modal from Footer) */}
        {!adminOnly && (
          <div className="grid grid-cols-3 border-b border-cream-border bg-cream-surface/75 text-xs font-bold">
            {(
              [
                { id: 'login', label: 'Login' },
                { id: 'register', label: 'Register' },
                { id: 'admin', label: 'Admin Login' },
              ] as const
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(tab.id);
                    setAdminError(null);
                    setCandError(null);
                    setCandSuccess(null);
                  }}
                  className={`inline-flex items-center justify-center gap-1.5 py-3 px-2 transition-colors cursor-pointer ${
                    active
                      ? 'bg-cream text-walnut border-b-2 border-teak'
                      : 'text-walnut-muted hover:text-walnut'
                  }`}
                >
                  {tab.id === 'admin' && <Lock className="h-3.5 w-3.5 text-teak" aria-hidden="true" />}
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Body */}
        <div className="p-6">
          {activeTab === 'admin' ? (
            <form onSubmit={handleAdminSubmit} noValidate className="space-y-4">
              <p className="text-xs leading-relaxed text-walnut-muted">
                Authorized administrators only. Enter your credentials to open the protected Admin
                Dashboard.
              </p>

              <div>
                <label
                  htmlFor="admin-login-username"
                  className="block text-xs font-semibold text-walnut mb-1.5"
                >
                  Username
                </label>
                <input
                  id="admin-login-username"
                  type="text"
                  autoComplete="off"
                  value={adminUser}
                  onChange={(e) => {
                    setAdminUser(e.target.value);
                    setAdminError(null);
                  }}
                  className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-login-password"
                  className="block text-xs font-semibold text-walnut mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-login-password"
                    type={showAdminPass ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={adminPass}
                    onChange={(e) => {
                      setAdminPass(e.target.value);
                      setAdminError(null);
                    }}
                    className="w-full rounded-lg border border-cream-border bg-cream-surface/50 pl-3.5 pr-10 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowAdminPass((prev) => !prev)}
                    aria-label={showAdminPass ? 'Hide password' : 'Show password'}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-walnut-muted hover:text-walnut cursor-pointer"
                  >
                    {showAdminPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {adminError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {adminError}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                Sign In to Admin Panel
              </button>
            </form>
          ) : (
            <form onSubmit={handleCandidateSubmit} noValidate className="space-y-4">
              {candSuccess ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 space-y-2">
                  <div className="flex items-start gap-2.5 text-emerald-800">
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-xs sm:text-sm font-medium leading-relaxed">{candSuccess}</p>
                  </div>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-2 w-full rounded-lg bg-walnut px-4 py-2 text-xs font-semibold text-cream hover:bg-walnut-soft cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <>
                  {activeTab === 'register' && (
                    <div>
                      <label
                        htmlFor="cand-name"
                        className="block text-xs font-semibold text-walnut mb-1.5"
                      >
                        Full Name
                      </label>
                      <input
                        id="cand-name"
                        type="text"
                        value={candName}
                        onChange={(e) => {
                          setCandName(e.target.value);
                          setCandError(null);
                        }}
                        placeholder="Enter your full name"
                        className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="cand-email"
                      className="block text-xs font-semibold text-walnut mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="cand-email"
                      type="email"
                      value={candEmail}
                      onChange={(e) => {
                        setCandEmail(e.target.value);
                        setCandError(null);
                      }}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cand-pass"
                      className="block text-xs font-semibold text-walnut mb-1.5"
                    >
                      Password
                    </label>
                    <div className="relative">
                      <input
                        id="cand-pass"
                        type={showCandPass ? 'text' : 'password'}
                        value={candPass}
                        onChange={(e) => {
                          setCandPass(e.target.value);
                          setCandError(null);
                        }}
                        placeholder="Enter password"
                        className="w-full rounded-lg border border-cream-border bg-cream-surface/50 pl-3.5 pr-10 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowCandPass((prev) => !prev)}
                        aria-label={showCandPass ? 'Hide password' : 'Show password'}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-walnut-muted hover:text-walnut cursor-pointer"
                      >
                        {showCandPass ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {candError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700"
                    >
                      {candError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-lg bg-teak px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
                  >
                    {activeTab === 'register' ? 'Create Candidate Account' : 'Sign In'}
                  </button>
                </>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
