import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';

export function ContactPage() {
  const { settings, phoneHref, addInquiry, buildStoreWhatsAppUrl } = useStore();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Workshop Visit & Timber Inspection');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 10) {
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address or leave the email field blank.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please include a brief note (at least 10 characters) about how we can help.');
      return;
    }
    setError(null);
    addInquiry({
      source: 'Contact Form',
      customerName: name.trim(),
      phone: phone.trim(),
      selectedFurniture: topic,
      dimensions: 'To be discussed',
      targetBudget: 'Custom Quote Requested',
      notes: [message.trim(), email.trim() ? `Email: ${email.trim()}` : '']
        .filter(Boolean)
        .join(' · '),
    });
    setSubmitted(true);
  };

  const whatsappDirectUrl = buildStoreWhatsAppUrl(
    [
      `*Website Inquiry — ${BRAND.name}*`,
      `Name: ${name.trim() || 'Customer'}`,
      `Phone: ${phone.trim() || 'Not provided'}`,
      `Topic: ${topic}`,
      `Message: ${message.trim() || 'Hello, I would like to connect with your Tetulmari workshop.'}`,
    ].join('\n')
  );

  return (
    <div
      id="contact-section"
      className="scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16"
    >
      <div className="border-b border-cream-border pb-8">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
          Visit Workshop & Contact
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
          Connect With Our Tetulmari, Dhanbad Workshop
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-walnut-muted">
          Drop in to view seasoned timber planks, request an in-home room measurement in Dhanbad,
          or call our workshop desk directly.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Column: Address, Hours & Warm Cartographic Map Card */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-6 space-y-5">
            <h2 className="font-serif text-xl font-semibold text-walnut">
              Workshop & Showroom Details
            </h2>

            <div className="space-y-4 text-sm text-walnut-soft">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-walnut">Workshop Address</p>
                  <p className="mt-0.5 leading-relaxed">{settings.workshopAddress}</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-walnut">Phone & WhatsApp</p>
                  <a
                    href={phoneHref}
                    className="mt-0.5 inline-block hover:text-teak transition-colors tabular-nums"
                  >
                    {settings.contactPhone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="h-5 w-5 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-walnut">Email</p>
                  <a
                    href={`mailto:${settings.contactEmail}`}
                    className="mt-0.5 inline-block hover:text-teak transition-colors"
                  >
                    {settings.contactEmail}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-walnut">Working Hours</p>
                  <p className="mt-0.5">{BRAND.hours}</p>
                  <p className="text-xs text-walnut-muted">{BRAND.sundayHours}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Embedded Warm Architectural Map Card (Zero Blue) */}
          <div className="overflow-hidden rounded-xl border border-cream-border bg-cream warm-shadow">
            <div className="relative aspect-[16/10] w-full bg-cream-surface">
              <svg
                viewBox="0 0 480 280"
                className="h-full w-full"
                role="img"
                aria-label="Schematic location map of Dhanbad Woodcraft in Nichitpur Township, Tetulmari, Dhanbad"
              >
                <rect width="480" height="280" fill="#F3ECE1" />
                {/* Subtle parchment topographic grid */}
                {[60, 120, 180, 240, 300, 360, 420].map((x) => (
                  <line key={x} x1={x} y1="0" x2={x} y2="280" stroke="#E4D7C5" strokeWidth="1" />
                ))}
                {[56, 112, 168, 224].map((y) => (
                  <line key={y} x1="0" y1={y} x2="480" y2={y} stroke="#E4D7C5" strokeWidth="1" />
                ))}

                {/* Major Warm Road Arteries (Katras Road & Tetulmari Link) */}
                <path
                  d="M -10 210 Q 150 180 250 140 T 490 92"
                  fill="none"
                  stroke="#D5C2AA"
                  strokeWidth="14"
                />
                <path
                  d="M -10 210 Q 150 180 250 140 T 490 92"
                  fill="none"
                  stroke="#FAF6F0"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                />
                <path
                  d="M 190 -10 Q 210 110 245 142 T 315 290"
                  fill="none"
                  stroke="#DECBB4"
                  strokeWidth="9"
                />

                {/* Landmarks */}
                <circle cx="96" cy="192" r="4" fill="#6E554B" />
                <text x="96" y="212" textAnchor="middle" fill="#6E554B" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
                  Katrasgarh
                </text>

                <circle cx="404" cy="112" r="4" fill="#6E554B" />
                <text x="404" y="132" textAnchor="middle" fill="#6E554B" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
                  Dhanbad Jn (12 km)
                </text>

                <circle cx="292" cy="238" r="4" fill="#6E554B" />
                <text x="292" y="256" textAnchor="middle" fill="#6E554B" fontSize="10.5" fontFamily="Plus Jakarta Sans, sans-serif">
                  Bank More
                </text>

                {/* Workshop Pin */}
                <circle cx="242" cy="138" r="24" fill="#C86D3B" opacity="0.16" />
                <circle cx="242" cy="138" r="10" fill="#C86D3B" stroke="#FAF6F0" strokeWidth="3" />
                <rect x="130" y="76" width="224" height="44" rx="8" fill="#3E2723" />
                <text
                  x="242"
                  y="95"
                  textAnchor="middle"
                  fill="#FAF6F0"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Playfair Display, Georgia, serif"
                >
                  Dhanbad Woodcraft Workshop
                </text>
                <text
                  x="242"
                  y="111"
                  textAnchor="middle"
                  fill="#E9D5BC"
                  fontSize="10"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  Nichitpur Township · Tetulmari, 828121
                </text>
              </svg>
            </div>

            <div className="p-4 flex items-center justify-between gap-3 border-t border-cream-border">
              <span className="text-xs text-walnut-muted">
                15 mins from Katras Road · Easy loading access
              </span>
              <a
                href={BRAND.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-walnut px-3.5 py-2 text-xs font-semibold text-cream hover:bg-walnut-soft transition-colors whitespace-nowrap shrink-0"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Validated Direct Inquiry Form */}
        <div className="lg:col-span-7">
          <div className="rounded-xl border border-cream-border bg-cream-surface/55 p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-walnut">
              Send a Direct Workshop Inquiry
            </h2>
            <p className="mt-1.5 text-sm text-walnut-muted">
              Ask about current timber stock, bulk wedding furniture sets, or schedule a home
              measurement visit anywhere in Dhanbad district.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl bg-moss-bg border border-moss/25 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-moss mt-0.5" aria-hidden="true" />
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-moss">
                      Inquiry Received — Thank You, {name.trim()}
                    </h3>
                    <p className="mt-1.5 text-sm text-walnut-soft leading-relaxed">
                      Our Tetulmari desk has logged your message regarding{' '}
                      <span className="font-semibold text-walnut">{topic}</span>. We will call you
                      back on <span className="font-semibold tabular-nums">{phone}</span> during
                      working hours ({BRAND.hours}).
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Also Send on WhatsApp Now
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="rounded-lg border border-cream-border bg-cream px-4 py-2.5 text-sm font-medium text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setError(null);
                      }}
                      placeholder="e.g., Dr. Sanjay Verma"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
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
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Email Address (Optional)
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
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Inquiry Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                    >
                      <option>Workshop Visit & Timber Inspection</option>
                      <option>Custom Furniture Measurement Quote</option>
                      <option>Wedding / Full-Home Furniture Package</option>
                      <option>Existing Order & Delivery Schedule</option>
                      <option>Warranty & Wood Care Support</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-walnut-soft mb-1"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      setError(null);
                    }}
                    placeholder="Share your furniture requirements, preferred visit day, or delivery locality in Dhanbad..."
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-lg bg-rust-bg px-4 py-2.5 text-xs font-medium text-rust border border-rust/25"
                  >
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    className="rounded-lg bg-teak px-6 py-3 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
                  >
                    Submit Workshop Inquiry
                  </button>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      addInquiry({
                        source: 'Contact Form',
                        customerName: name.trim() || 'WhatsApp Contact Visitor',
                        phone: phone.trim() || 'Via WhatsApp Chat',
                        selectedFurniture: topic,
                        dimensions: 'To be discussed',
                        targetBudget: 'Custom Quote Requested',
                        notes: message.trim() || 'Direct WhatsApp inquiry from Contact page',
                      });
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border border-walnut/30 bg-cream px-5 py-3 text-sm font-semibold text-walnut hover:bg-cream-surface transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 text-teak" aria-hidden="true" />
                    Message Directly on WhatsApp
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
