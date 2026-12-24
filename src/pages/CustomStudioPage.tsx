import { Check, CheckCircle2, Copy, MessageCircle, Ruler } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { BRAND } from '../data/brand';
import {
  MANUFACTURING_MODE_LABELS,
  ManufacturingMode,
  WOOD_GRADE_MAP,
  WOOD_GRADES,
  WoodGradeId,
} from '../data/pricing';
import { POLISH_FINISHES, PolishFinish } from '../data/products';

interface CustomStudioPageProps {
  prefillFurnitureType?: string;
}

const FURNITURE_TYPES = [
  'King / Queen Solid Wood Bed',
  'Carved Pooja Mandir / Wall Temple',
  '6-Seater / 4-Seater Dining Table Set',
  'Living Room Sofa Set / L-Shape / Diwan',
  'Executive / Student Study Table',
  '3-Door / 4-Door Wardrobe (Almirah)',
  'Bookshelf / Library Wall Unit',
  'Modular Kitchen & Storage Cabinetry',
  'Bedroom Dresser / Chest / Mirror',
  'TV Console / Shoe Rack / Utility',
  'Main Door / Window / Curtain Fittings',
  'Other Bespoke Furniture',
];

const BUDGET_RANGES = [
  '₹15,000 – ₹30,000',
  '₹30,000 – ₹60,000',
  '₹60,000 – ₹1,00,000',
  '₹1,00,000+',
];

export function CustomStudioPage({ prefillFurnitureType }: CustomStudioPageProps) {
  const { settings, addInquiry, buildStoreWhatsAppUrl } = useStore();
  const [furnitureType, setFurnitureType] = useState(
    prefillFurnitureType || FURNITURE_TYPES[0]
  );
  const [woodGrade, setWoodGrade] = useState<WoodGradeId>('grade-a');
  const [polishFinish, setPolishFinish] = useState<PolishFinish>('Honey Oak');
  const [manufacturingMode, setManufacturingMode] = useState<ManufacturingMode>('workshop');
  const [unit, setUnit] = useState<'Inches' | 'Feet'>('Inches');
  const [length, setLength] = useState('78');
  const [width, setWidth] = useState('72');
  const [height, setHeight] = useState('42');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [notes, setNotes] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillFurnitureType) {
      setFurnitureType(prefillFurnitureType);
    }
  }, [prefillFurnitureType]);

  const gradeSpec = WOOD_GRADE_MAP[woodGrade];
  const dimensionString = `${length || '—'} × ${width || '—'} × ${height || '—'} ${unit} (L × W × H)`;

  const structuredInquiry = useMemo(() => {
    const lines = [
      `*Bespoke Custom Furniture Inquiry — ${BRAND.name}*`,
      ...(submittedRef ? [`Reference: ${submittedRef}`] : []),
      `--------------------------------`,
      `Furniture Type: ${furnitureType}`,
      `Wood Grade: ${gradeSpec.shortLabel} (${gradeSpec.timbers})`,
      `Warranty Tier: ${gradeSpec.warrantyLabel}`,
      `4-Coat Polish Finish: ${polishFinish} (Asian Paints PU / Melamine)`,
      `Manufacturing: ${MANUFACTURING_MODE_LABELS[manufacturingMode]}`,
      `Dimensions: ${dimensionString}`,
      `Target Budget: ${budget}`,
      `--------------------------------`,
      `Customer Name: ${customerName.trim() || 'Not specified'}`,
      `Mobile / WhatsApp: ${customerPhone.trim() || 'Not specified'}`,
      `Delivery Locality: ${deliveryArea.trim() || 'Dhanbad / Jharkhand'}`,
      ...(notes.trim() ? [`Design Notes: ${notes.trim()}`] : []),
    ];
    return lines.join('\n');
  }, [
    submittedRef,
    furnitureType,
    gradeSpec,
    polishFinish,
    manufacturingMode,
    dimensionString,
    budget,
    customerName,
    customerPhone,
    deliveryArea,
    notes,
  ]);

  const whatsappUrl = useMemo(
    () => buildStoreWhatsAppUrl(structuredInquiry),
    [buildStoreWhatsAppUrl, structuredInquiry]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setError('Please enter your name so our master carpenter can address your quote.');
      return;
    }
    if (customerPhone.trim().replace(/\D/g, '').length < 10) {
      setError('Please provide a valid 10-digit phone or WhatsApp number.');
      return;
    }
    if (!length.trim() || !width.trim() || !height.trim()) {
      setError('Please enter approximate Length, Width, and Height dimensions.');
      return;
    }

    setError(null);
    const ref = `DW-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(ref);
    addInquiry({
      source: 'Custom Studio',
      customerName: customerName.trim(),
      phone: customerPhone.trim(),
      selectedFurniture: `${furnitureType} (${gradeSpec.code} · ${polishFinish})`,
      dimensions: dimensionString,
      targetBudget: budget,
      notes: [
        `Ref: ${ref}`,
        `Build: ${MANUFACTURING_MODE_LABELS[manufacturingMode]}`,
        deliveryArea.trim() ? `Area: ${deliveryArea.trim()}` : '',
        notes.trim(),
      ]
        .filter(Boolean)
        .join(' · '),
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(structuredInquiry);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="border-b border-cream-border pb-8">
        <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
          Bespoke Custom Furniture Studio
        </p>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
          Commission Furniture to Your Exact Room Dimensions
        </h1>
        <p className="mt-2 max-w-2xl text-sm sm:text-base text-walnut-muted leading-relaxed">
          Select Wood Grade (A+, A, or B), 4-coat polish tone, workshop vs. on-site home carpentry,
          and exact measurements. Our Tetulmari workshop returns an exact CFT quote on WhatsApp
          within 24 hours.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-7 space-y-7 rounded-xl border border-cream-border bg-cream-surface/55 p-6 sm:p-8"
        >
          {/* 1. Furniture Type */}
          <div>
            <label
              htmlFor="custom-type"
              className="block font-serif text-lg font-semibold text-walnut"
            >
              01. Choose Furniture or Woodwork Type
            </label>
            <select
              id="custom-type"
              value={furnitureType}
              onChange={(e) => {
                setFurnitureType(e.target.value);
                setSubmittedRef(null);
              }}
              className="mt-2.5 w-full rounded-lg border border-cream-border bg-cream px-4 py-3 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
            >
              {FURNITURE_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          {/* 2. Wood Grade Selection */}
          <div>
            <p className="font-serif text-lg font-semibold text-walnut">
              02. Select Wood Grade (लकड़ी का दर्जा)
            </p>
            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {WOOD_GRADES.map((option) => {
                const active = woodGrade === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => {
                      setWoodGrade(option.id);
                      setSubmittedRef(null);
                    }}
                    className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-teak bg-cream warm-shadow'
                        : 'border-cream-border bg-cream/60 hover:border-walnut-subtle'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-walnut">{option.code}</span>
                      <span className="text-[11px] font-semibold text-teak tabular-nums">
                        {option.priceDeltaLabel}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-walnut-soft">{option.timbers}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-walnut-muted">
                      {option.warrantyLabel}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Polish Finish & Manufacturing Preference */}
          <div className="space-y-5">
            <div>
              <p className="font-serif text-lg font-semibold text-walnut">
                03. Choose 4-Coat Polish Finish
              </p>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {POLISH_FINISHES.map((finish) => {
                  const active = polishFinish === finish.name;
                  return (
                    <button
                      key={finish.name}
                      type="button"
                      onClick={() => {
                        setPolishFinish(finish.name);
                        setSubmittedRef(null);
                      }}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-teak bg-cream warm-shadow'
                          : 'border-cream-border bg-cream/60 hover:border-walnut-subtle'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-5 w-5 rounded-full shrink-0 border border-walnut/25"
                          style={{ backgroundColor: finish.swatch }}
                          aria-hidden="true"
                        />
                        <span className="text-sm font-semibold text-walnut">{finish.name}</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-walnut-muted">
                        {finish.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-serif text-lg font-semibold text-walnut">
                04. Manufacturing Preference
              </p>
              <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(['workshop', 'onsite'] as ManufacturingMode[]).map((mode) => {
                  const active = manufacturingMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setManufacturingMode(mode);
                        setSubmittedRef(null);
                      }}
                      className={`rounded-lg border p-3.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-teak bg-cream warm-shadow'
                          : 'border-cream-border bg-cream/60 hover:border-walnut-subtle'
                      }`}
                    >
                      <p className="text-sm font-semibold text-walnut">
                        {MANUFACTURING_MODE_LABELS[mode]}
                      </p>
                      <p className="mt-1 text-xs text-walnut-muted">
                        {mode === 'workshop'
                          ? 'Crafted cleanly at Nichitpur Township & delivered ready to assemble.'
                          : 'Our karigars build & fit modular kitchens, doors, or closets at your home.'}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Dimensions */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-serif text-lg font-semibold text-walnut">
                05. Target Dimensions (L × W × H)
              </p>
              <div className="inline-flex rounded-lg border border-cream-border bg-cream p-0.5 text-xs">
                {(['Inches', 'Feet'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    className={`rounded-md px-3 py-1 font-medium transition-colors cursor-pointer ${
                      unit === u ? 'bg-walnut text-cream' : 'text-walnut-muted hover:text-walnut'
                    }`}
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="dim-l" className="block text-xs font-medium text-walnut-muted mb-1">
                  Length ({unit})
                </label>
                <input
                  id="dim-l"
                  type="text"
                  value={length}
                  onChange={(e) => setLength(e.target.value)}
                  className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="dim-w" className="block text-xs font-medium text-walnut-muted mb-1">
                  Width / Depth ({unit})
                </label>
                <input
                  id="dim-w"
                  type="text"
                  value={width}
                  onChange={(e) => setWidth(e.target.value)}
                  className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="dim-h" className="block text-xs font-medium text-walnut-muted mb-1">
                  Height ({unit})
                </label>
                <input
                  id="dim-h"
                  type="text"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* 6. Budget Range */}
          <div>
            <p className="font-serif text-lg font-semibold text-walnut">
              06. Approximate Budget Range
            </p>
            <div className="mt-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {BUDGET_RANGES.map((range) => {
                const active = budget === range;
                return (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setBudget(range)}
                    className={`rounded-lg border px-3 py-2.5 text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                      active
                        ? 'border-teak bg-walnut text-cream'
                        : 'border-cream-border bg-cream text-walnut-soft hover:border-walnut-subtle'
                    }`}
                  >
                    {range}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 7. Contact & Design Notes */}
          <div className="space-y-4 pt-2 border-t border-cream-border">
            <p className="font-serif text-lg font-semibold text-walnut">
              07. Your Details & Design Notes
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="custom-name"
                  className="block text-xs font-medium text-walnut-soft mb-1"
                >
                  Full Name *
                </label>
                <input
                  id="custom-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => {
                    setCustomerName(e.target.value);
                    setError(null);
                  }}
                  placeholder="e.g., Vivek Banerjee"
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="custom-phone"
                  className="block text-xs font-medium text-walnut-soft mb-1"
                >
                  Phone / WhatsApp Number *
                </label>
                <input
                  id="custom-phone"
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => {
                    setCustomerPhone(e.target.value);
                    setError(null);
                  }}
                  placeholder="+91 95XXXXXXXX"
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="custom-area"
                className="block text-xs font-medium text-walnut-soft mb-1"
              >
                Delivery Area / City
              </label>
              <input
                id="custom-area"
                type="text"
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
                placeholder="e.g., Hirapur, Saraidhela, Bank More, Jharia, Bokaro Steel City"
                className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="custom-notes"
                className="block text-xs font-medium text-walnut-soft mb-1"
              >
                Carving, Hydraulic Lift, Hettich Channels or Fabric Notes
              </label>
              <textarea
                id="custom-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us about carving motifs, 304 SS hydraulic storage, brass bells, or kitchen layout..."
                className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-rust-bg px-4 py-3 text-xs font-medium text-rust border border-rust/25"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-teak px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
          >
            Generate Custom Workshop Specification
          </button>
        </form>

        {/* Right: Live Spec Sheet */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-xl border border-cream-border bg-cream p-6 warm-shadow">
            <div className="flex items-center justify-between gap-2 border-b border-cream-border pb-4">
              <div className="flex items-center gap-2">
                <Ruler className="h-4 w-4 text-teak" aria-hidden="true" />
                <h2 className="font-serif text-lg font-semibold text-walnut">
                  Live Workshop Spec Sheet
                </h2>
              </div>
              {submittedRef && (
                <span className="text-xs font-semibold text-moss tabular-nums">
                  Ref {submittedRef}
                </span>
              )}
            </div>

            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-cream-border/60 pb-2.5">
                <dt className="text-walnut-muted">Piece</dt>
                <dd className="font-medium text-walnut text-right">{furnitureType}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-cream-border/60 pb-2.5">
                <dt className="text-walnut-muted">Wood Grade</dt>
                <dd className="font-medium text-walnut text-right">{gradeSpec.shortLabel}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-cream-border/60 pb-2.5">
                <dt className="text-walnut-muted">Manufacturing</dt>
                <dd className="font-medium text-walnut text-right">
                  {MANUFACTURING_MODE_LABELS[manufacturingMode]}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-cream-border/60 pb-2.5">
                <dt className="text-walnut-muted">4-Coat Polish</dt>
                <dd className="font-medium text-walnut text-right">{polishFinish}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-cream-border/60 pb-2.5">
                <dt className="text-walnut-muted">Dimensions</dt>
                <dd className="font-medium text-walnut text-right tabular-nums">
                  {dimensionString}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-walnut-muted">Target Budget</dt>
                <dd className="font-semibold text-teak text-right tabular-nums">{budget}</dd>
              </div>
            </dl>

            {submittedRef ? (
              <div className="mt-6 space-y-3 rounded-xl bg-moss-bg p-4 border border-moss/25">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-moss mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-moss">
                      Specification Ready ({submittedRef})
                    </p>
                    <p className="mt-0.5 text-xs text-walnut-soft leading-relaxed">
                      Send this structured inquiry directly to our Tetulmari workshop desk on
                      WhatsApp ({settings.whatsappPhone}) for exact CFT timber estimates.
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-4 py-3 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Structured Inquiry on WhatsApp
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-cream-border bg-cream px-4 py-2 text-xs font-medium text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                      Copied Specification
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Specification Text
                    </>
                  )}
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-3 pt-4 border-t border-cream-border">
                <p className="text-xs leading-relaxed text-walnut-muted">
                  Complete your contact details on the left and click “Generate Custom Workshop
                  Specification”, or send your draft directly to WhatsApp now:
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    addInquiry({
                      source: 'Custom Studio',
                      customerName: customerName.trim() || 'Custom Draft Visitor',
                      phone: customerPhone.trim() || 'Via WhatsApp Chat',
                      selectedFurniture: `${furnitureType} (${gradeSpec.code})`,
                      dimensions: dimensionString,
                      targetBudget: budget,
                      notes: notes.trim() || 'Draft discussed directly on WhatsApp',
                    });
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-walnut/30 bg-cream-surface px-4 py-2.5 text-xs font-semibold text-walnut hover:bg-cream-deep transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-teak" aria-hidden="true" />
                  Discuss Draft on WhatsApp ({settings.whatsappPhone})
                </a>
              </div>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
