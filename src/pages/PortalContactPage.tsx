import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';
import React, { useState } from 'react';
import { usePortal } from '../context/PortalContext';

export function PortalContactPage() {
  const { siteSettings, addApplication } = usePortal();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Dhanbad');
  const [subject, setSubject] = useState('Career / Hiring Inquiry');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const telHref = `tel:${siteSettings.contactPhone.replace(/[^\d+]/g, '')}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim().length < 2) {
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
    if (message.trim().length < 10) {
      setError('Please write a short message (at least 10 characters).');
      return;
    }

    setError(null);
    const saved = addApplication({
      kind: 'inquiry',
      candidateName: fullName.trim(),
      jobTitle: subject.trim() || 'General Inquiry',
      email: email.trim(),
      phone: phone.trim(),
      qualification: 'Contact Form Inquiry',
      city: city.trim() || 'Dhanbad',
      resumeFilename: 'N/A',
      message: message.trim(),
    });
    setSubmittedRef(saved.id);
    setFullName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
      <div className="max-w-3xl space-y-3 border-b border-cream-border pb-6">
        <p className="text-xs font-bold uppercase tracking-[0.12em] text-teak">Get In Touch</p>
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-walnut leading-tight">
          Contact {siteSettings.brandName}
        </h1>
        <p className="text-sm sm:text-base leading-relaxed text-walnut-muted">
          Have a question about an open role, workshop walk-in interview timings, or craftsmanship
          apprenticeships? Send us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-cream-border bg-walnut text-cream p-6 sm:p-8 space-y-6 warm-shadow">
            <h2 className="font-serif text-2xl font-bold text-cream">Workshop & Hiring Desk</h2>

            <div className="space-y-4 text-sm text-cream/90">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-amber">
                    Address
                  </p>
                  <p className="mt-0.5 leading-relaxed">{siteSettings.contactAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-amber">Phone</p>
                  <a
                    href={telHref}
                    className="mt-0.5 block font-semibold hover:text-amber transition-colors tabular-nums"
                  >
                    {siteSettings.contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-amber">Email</p>
                  <a
                    href={`mailto:${siteSettings.contactEmail}`}
                    className="mt-0.5 block font-semibold hover:text-amber transition-colors break-all"
                  >
                    {siteSettings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-amber shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-amber">
                    Walk-In Hours
                  </p>
                  <p className="mt-0.5">Mon – Sat: 10:00 AM – 6:30 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-cream-border bg-cream-surface/75 p-4 text-xs leading-relaxed text-walnut-muted">
            <span className="font-bold text-walnut">Note: </span>
            {siteSettings.disclaimerNote}
          </div>
        </div>

        {/* Working Inquiry Form */}
        <div className="lg:col-span-7 rounded-2xl border border-cream-border bg-cream-surface/60 p-6 sm:p-8 warm-shadow">
          {submittedRef ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 text-center space-y-4">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-700" aria-hidden="true" />
              <div>
                <h2 className="font-serif text-2xl font-bold text-emerald-900">
                  Inquiry Sent Successfully!
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-emerald-800 leading-relaxed max-w-md mx-auto">
                  Reference <span className="font-bold tabular-nums">{submittedRef}</span> has been
                  recorded in demo mode and is immediately visible inside the Admin Panel’s
                  Applications / Inquiries section.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="inline-flex items-center justify-center rounded-lg bg-walnut px-5 py-2.5 text-xs sm:text-sm font-bold text-cream hover:bg-walnut-soft cursor-pointer"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <h2 className="font-serif text-2xl font-bold text-walnut">Send an Inquiry</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      setError(null);
                    }}
                    placeholder="Enter your name"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setError(null);
                    }}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError(null);
                    }}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-city"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    City
                  </label>
                  <input
                    id="contact-city"
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g., Dhanbad"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Inquiry Topic
                </label>
                <select
                  id="contact-subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                >
                  <option value="Career / Hiring Inquiry">Career / Hiring Inquiry</option>
                  <option value="Workshop Walk-In Visit">Workshop Walk-In Visit</option>
                  <option value="Apprenticeship & Training">Apprenticeship & Training</option>
                  <option value="General Question">General Question</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    setError(null);
                  }}
                  placeholder="Write your question or tell us about your experience..."
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-teak px-6 py-3 text-sm font-bold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
