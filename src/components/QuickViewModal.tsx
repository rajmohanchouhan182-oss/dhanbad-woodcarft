import {
  ArrowRight,
  Check,
  CheckCircle2,
  Hammer,
  IndianRupee,
  Layers,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
  UserCheck,
  Wrench,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AddToCartOptions } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { BRAND, formatINR, RouteId } from '../data/brand';
import {
  DimensionFeet,
  formatDimensionsFeet,
  getCategorySizePresets,
  getConfiguredPrice,
  getEstimatedCft,
  MANUFACTURING_MODE_LABELS,
  ManufacturingMode,
  SizeMode,
  SizePresetId,
  WOOD_GRADE_MAP,
  WOOD_GRADES,
  WoodGradeId,
} from '../data/pricing';
import { POLISH_FINISHES, PolishFinish, Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface QuickViewModalProps {
  product: Product | null;
  initialGrade?: WoodGradeId;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onAddToCart: (product: Product, options: AddToCartOptions) => void;
  onCustomize: (product: Product) => void;
  onNavigate: (route: RouteId) => void;
}

const BUDGET_PRESETS = [
  { label: '₹10k–₹20k', value: 20000 },
  { label: '₹20k–₹40k', value: 40000 },
  { label: '₹40k+', value: 60000 },
] as const;

export function QuickViewModal({
  product,
  initialGrade,
  onClose,
  onSelectProduct,
  onAddToCart,
  onCustomize,
  onNavigate,
}: QuickViewModalProps) {
  const { products, settings, addInquiry, buildStoreWhatsAppUrl } = useStore();
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const [selectedGrade, setSelectedGrade] = useState<WoodGradeId>('grade-a');
  const [selectedFinish, setSelectedFinish] = useState<PolishFinish>('Honey Oak');
  const [manufacturingMode, setManufacturingMode] = useState<ManufacturingMode>('workshop');
  const [sizeTab, setSizeTab] = useState<'preset' | 'custom'>('preset');
  const [selectedPreset, setSelectedPreset] = useState<SizePresetId>('medium');
  const [customLength, setCustomLength] = useState('6');
  const [customWidth, setCustomWidth] = useState('3');
  const [customHeight, setCustomHeight] = useState('3');
  const [budgetInput, setBudgetInput] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'materials'>('overview');
  const [added, setAdded] = useState(false);

  const sizePresets = useMemo(
    () => (product ? getCategorySizePresets(product.category) : []),
    [product]
  );

  useEffect(() => {
    if (product) {
      const presets = getCategorySizePresets(product.category);
      const med = presets.find((p) => p.id === 'medium') ?? presets[1];
      setSelectedGrade(initialGrade ?? product.defaultGrade);
      setSelectedFinish(product.defaultPolish);
      setManufacturingMode('workshop');
      setSizeTab('preset');
      setSelectedPreset('medium');
      setCustomLength(String(med.lengthFt));
      setCustomWidth(String(med.widthFt));
      setCustomHeight(String(med.heightFt));
      setBudgetInput('');
      setQuantity(1);
      setActiveTab('overview');
      setAdded(false);
      scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [product, initialGrade]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const activeSizeMode: SizeMode = sizeTab === 'custom' ? 'custom' : selectedPreset;

  const activeDimensionsFt = useMemo<DimensionFeet>(() => {
    const med = sizePresets.find((p) => p.id === 'medium') ?? {
      lengthFt: 5,
      widthFt: 2,
      heightFt: 3,
    };
    if (sizeTab === 'preset') {
      const preset = sizePresets.find((p) => p.id === selectedPreset) ?? med;
      return {
        lengthFt: preset.lengthFt,
        widthFt: preset.widthFt,
        heightFt: preset.heightFt,
      };
    }
    const parsedL = parseFloat(customLength);
    const parsedW = parseFloat(customWidth);
    const parsedH = parseFloat(customHeight);
    return {
      lengthFt: Number.isFinite(parsedL) && parsedL > 0 ? Math.min(25, parsedL) : med.lengthFt,
      widthFt: Number.isFinite(parsedW) && parsedW > 0 ? Math.min(15, parsedW) : med.widthFt,
      heightFt: Number.isFinite(parsedH) && parsedH > 0 ? Math.min(15, parsedH) : med.heightFt,
    };
  }, [sizePresets, sizeTab, selectedPreset, customLength, customWidth, customHeight]);

  const activeSizeSummary = useMemo(() => {
    const formatted = formatDimensionsFeet(activeDimensionsFt);
    if (sizeTab === 'custom') {
      return `Custom · ${formatted}`;
    }
    const preset = sizePresets.find((p) => p.id === selectedPreset);
    return `${preset?.label ?? 'Medium (Standard)'} · ${formatted}`;
  }, [activeDimensionsFt, sizeTab, sizePresets, selectedPreset]);

  const gradeSpec = WOOD_GRADE_MAP[selectedGrade];

  const unitPrice = useMemo(() => {
    if (!product) return 0;
    return getConfiguredPrice(
      product.basePrice,
      selectedGrade,
      product.category,
      activeSizeMode,
      activeDimensionsFt
    );
  }, [product, selectedGrade, activeSizeMode, activeDimensionsFt, settings.gradeMultipliers]);

  const estimatedCft = useMemo(() => {
    if (!product) return 0;
    return getEstimatedCft(product.cftUsed, product.category, activeSizeMode, activeDimensionsFt);
  }, [product, activeSizeMode, activeDimensionsFt]);

  const parsedBudget = useMemo(() => {
    const cleaned = Number(budgetInput.replace(/[^\d]/g, ''));
    return Number.isFinite(cleaned) && cleaned > 0 ? cleaned : 0;
  }, [budgetInput]);

  const budgetFeedback = useMemo(() => {
    if (!product || parsedBudget <= 0) return null;

    if (parsedBudget >= unitPrice) {
      const margin = parsedBudget - unitPrice;
      return {
        fits: true,
        headline: `Fits your budget with ${gradeSpec.shortLabel}`,
        detail:
          margin > 0
            ? `Estimated ${formatINR(unitPrice)} is ${formatINR(margin)} within your ${formatINR(parsedBudget)} target budget.`
            : `Exact match for your ${formatINR(parsedBudget)} target budget.`,
        suggestedGrade: null as WoodGradeId | null,
        suggestedPreset: null as SizePresetId | null,
      };
    }

    // Check best smart adjustment to fit buyer's budget
    const gradeBSameSize = getConfiguredPrice(
      product.basePrice,
      'grade-b',
      product.category,
      activeSizeMode,
      activeDimensionsFt
    );
    const sameGradeSmall = getConfiguredPrice(
      product.basePrice,
      selectedGrade,
      product.category,
      'small'
    );
    const sameGradeMedium = getConfiguredPrice(
      product.basePrice,
      selectedGrade,
      product.category,
      'medium'
    );
    const gradeBMedium = getConfiguredPrice(
      product.basePrice,
      'grade-b',
      product.category,
      'medium'
    );
    const gradeBSmall = getConfiguredPrice(product.basePrice, 'grade-b', product.category, 'small');

    if (selectedGrade !== 'grade-b' && gradeBSameSize <= parsedBudget) {
      return {
        fits: false,
        headline: `Tip: Switch to Grade B Marine Ply (${formatINR(gradeBSameSize)}) to fit within ${formatINR(parsedBudget)}`,
        detail: `Current selection is ${formatINR(unitPrice - parsedBudget)} above your target budget.`,
        suggestedGrade: 'grade-b' as WoodGradeId,
        suggestedPreset: null as SizePresetId | null,
      };
    }

    if (activeSizeMode !== 'medium' && activeSizeMode !== 'small' && sameGradeMedium <= parsedBudget) {
      return {
        fits: false,
        headline: `Tip: Switch to Medium (Standard) size (${formatINR(sameGradeMedium)}) to fit within ${formatINR(parsedBudget)}`,
        detail: `Keeps your chosen ${gradeSpec.code} timber within budget.`,
        suggestedGrade: null as WoodGradeId | null,
        suggestedPreset: 'medium' as SizePresetId,
      };
    }

    if (activeSizeMode !== 'small' && sameGradeSmall <= parsedBudget) {
      return {
        fits: false,
        headline: `Tip: Switch to Small size (${formatINR(sameGradeSmall)}) to fit within ${formatINR(parsedBudget)}`,
        detail: `Keeps your chosen ${gradeSpec.code} timber while meeting ${formatINR(parsedBudget)}.`,
        suggestedGrade: null as WoodGradeId | null,
        suggestedPreset: 'small' as SizePresetId,
      };
    }

    if (gradeBMedium <= parsedBudget) {
      return {
        fits: false,
        headline: `Tip: Switch to Grade B Marine Ply & Medium size (${formatINR(gradeBMedium)}) to fit within ${formatINR(parsedBudget)}`,
        detail: `Uses solid seasoned frame + ISI BWP Marine Ply to match your budget cleanly.`,
        suggestedGrade: 'grade-b' as WoodGradeId,
        suggestedPreset: 'medium' as SizePresetId,
      };
    }

    if (gradeBSmall <= parsedBudget) {
      return {
        fits: false,
        headline: `Tip: Switch to Grade B Marine Ply & Small size (${formatINR(gradeBSmall)}) to fit within ${formatINR(parsedBudget)}`,
        detail: `Best compact solid-wood configuration for a ${formatINR(parsedBudget)} target budget.`,
        suggestedGrade: 'grade-b' as WoodGradeId,
        suggestedPreset: 'small' as SizePresetId,
      };
    }

    return {
      fits: false,
      headline: `Tip: Switch to Grade B Marine Ply or Small size (${formatINR(gradeBSmall)}) or share your ${formatINR(parsedBudget)} budget on WhatsApp`,
      detail: `Our Tetulmari karigar ${product.karigarName} can tailor timber thickness & drawer layout to approach your budget.`,
      suggestedGrade: 'grade-b' as WoodGradeId,
      suggestedPreset: 'small' as SizePresetId,
    };
  }, [product, parsedBudget, unitPrice, gradeSpec, selectedGrade, activeSizeMode, activeDimensionsFt]);

  const siblingDesigns = useMemo(() => {
    if (!product) return [];
    return products.filter((p) => p.category === product.category && p.id !== product.id);
  }, [product, products]);

  const directWhatsAppUrl = useMemo(() => {
    if (!product) return '#';
    const total = unitPrice * quantity;
    return buildStoreWhatsAppUrl(
      [
        `*Size & Budget Booking — ${BRAND.name}*`,
        `--------------------------------`,
        `Product: ${product.name}`,
        `Category: ${product.category}`,
        `Selected Size: ${activeSizeSummary}`,
        `Exact Feet (L × W × H): ${activeDimensionsFt.lengthFt} ft × ${activeDimensionsFt.widthFt} ft × ${activeDimensionsFt.heightFt} ft`,
        `Wood Grade: ${gradeSpec.shortLabel} (${gradeSpec.timbers})`,
        `Est. Timber Volume: ${estimatedCft.toFixed(1)} CFT`,
        `Polish Finish: ${selectedFinish} (4-Coat Asian Paints PU/Melamine)`,
        `Master Karigar: ${product.karigarName}`,
        `Adhesive & Hardware: Fevicol Marine / Fevicol SH (D3 Waterproof) + ${product.materialsUsed.hardware}`,
        `Where to Build: ${MANUFACTURING_MODE_LABELS[manufacturingMode]}`,
        ...(parsedBudget > 0 ? [`Customer Target Budget: ${formatINR(parsedBudget)}`] : []),
        `Estimated Price: ${formatINR(unitPrice)} × ${quantity} = ${formatINR(total)}`,
        `Warranty: ${gradeSpec.warrantyLabel}`,
        `--------------------------------`,
        `Please confirm custom size quote & Dhanbad workshop schedule.`,
      ].join('\n')
    );
  }, [
    product,
    buildStoreWhatsAppUrl,
    activeSizeSummary,
    activeDimensionsFt,
    gradeSpec,
    estimatedCft,
    selectedFinish,
    manufacturingMode,
    parsedBudget,
    quantity,
    unitPrice,
  ]);

  if (!product) return null;

  const handleAdd = () => {
    onAddToCart(product, {
      grade: selectedGrade,
      finish: selectedFinish,
      quantity,
      manufacturingMode,
      sizeMode: activeSizeMode,
      dimensionsFt: activeDimensionsFt,
      targetBudget: parsedBudget > 0 ? parsedBudget : undefined,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  };

  const applyBudgetSuggestion = () => {
    if (!budgetFeedback) return;
    if (budgetFeedback.suggestedGrade) {
      setSelectedGrade(budgetFeedback.suggestedGrade);
    }
    if (budgetFeedback.suggestedPreset) {
      setSizeTab('preset');
      setSelectedPreset(budgetFeedback.suggestedPreset);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
    >
      <button
        type="button"
        aria-label="Close product preview"
        onClick={onClose}
        className="fixed inset-0 bg-walnut/55 backdrop-blur-[2px] cursor-default"
      />

      <div
        ref={scrollContainerRef}
        className="relative z-10 grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-xl border border-cream-border bg-cream lg:grid-cols-12 warm-shadow"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-3 top-3 z-20 rounded-lg bg-cream/95 p-2 text-walnut border border-cream-border hover:bg-cream-surface transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Column: Real Photo & Complete Craftsmanship Spec Block */}
        <div className="lg:col-span-5 flex flex-col bg-cream-surface border-b lg:border-b-0 lg:border-r border-cream-border">
          <div className="aspect-[4/3] w-full overflow-hidden">
            <ProductVisual
              product={{ ...product, defaultPolish: selectedFinish }}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </div>

          <div className="p-5 space-y-3.5 text-xs text-walnut-soft flex-1 flex flex-col justify-between">
            <div className="space-y-3">
              {/* Master Karigar Highlight */}
              <div className="rounded-lg border border-cream-border bg-cream p-3">
                <div className="flex items-start gap-2.5">
                  <UserCheck className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-teak">
                      Master Karigar Assigned
                    </p>
                    <p className="font-serif text-sm font-bold text-walnut mt-0.5">
                      {product.karigarName}
                    </p>
                    <p className="text-[11px] text-walnut-muted leading-snug mt-0.5">
                      {product.karigarRole}
                    </p>
                  </div>
                </div>
              </div>

              {/* Key Workshop Transparency Specs */}
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2 border-b border-cream-border pb-2">
                  <span className="text-walnut-muted">Active Dimensions</span>
                  <span className="font-semibold text-walnut text-right tabular-nums">
                    {formatDimensionsFeet(activeDimensionsFt)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-cream-border pb-2">
                  <span className="text-walnut-muted">Wood & Est. Volume</span>
                  <span className="font-semibold text-walnut tabular-nums text-right">
                    {gradeSpec.code} · {estimatedCft.toFixed(1)} CFT
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2 border-b border-cream-border pb-2">
                  <span className="text-walnut-muted shrink-0">Adhesive</span>
                  <span className="font-semibold text-walnut text-right">
                    Fevicol Marine / Fevicol SH (D3 Waterproof)
                  </span>
                </div>
                <div className="flex items-start justify-between gap-2 border-b border-cream-border pb-2">
                  <span className="text-walnut-muted shrink-0">Hardware</span>
                  <span className="font-medium text-walnut text-right line-clamp-2">
                    {product.materialsUsed.hardware}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2 border-b border-cream-border pb-2">
                  <span className="text-walnut-muted">Build Location</span>
                  <span className="font-semibold text-walnut text-right">
                    {MANUFACTURING_MODE_LABELS[manufacturingMode]}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-walnut-muted">Written Warranty</span>
                  <span className="font-semibold text-moss text-right">
                    {gradeSpec.warrantyLabel}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate('materials');
              }}
              className="mt-4 inline-flex items-center justify-between rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-xs font-semibold text-walnut hover:border-teak transition-colors cursor-pointer"
            >
              <span>Read Full Wood Grades & Delivery Guide</span>
              <ArrowRight className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right Column: Universal Size & Custom Feet, Target Budget, Wood Grade, Finish, Tabs & Actions */}
        <div className="lg:col-span-7 flex flex-col p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs text-walnut-muted pr-8">
            <span>{product.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{estimatedCft.toFixed(1)} CFT Est. Solid Wood</span>
            <span aria-hidden="true">·</span>
            <span>{product.availability}</span>
          </div>

          <h2 className="mt-1.5 font-serif text-2xl sm:text-3xl font-bold text-walnut leading-tight">
            {product.name}
          </h2>

          {/* Dynamic Synchronized Price Display */}
          <div className="mt-3 flex flex-wrap items-baseline gap-2.5">
            <p className="text-2xl sm:text-3xl font-bold text-walnut tabular-nums">
              {formatINR(unitPrice)}
            </p>
            <span className="text-xs font-semibold text-teak">
              {gradeSpec.code} · {sizeTab === 'custom' ? 'Custom Feet' : selectedPreset.toUpperCase()}
            </span>
            <span className="text-xs text-walnut-muted tabular-nums">
              · Standard Grade A Base: {formatINR(product.basePrice)}
            </span>
          </div>

          {/* 1. UNIVERSAL SIZE & CUSTOM MEASUREMENT PANEL */}
          <div className="mt-4 rounded-xl border border-cream-border bg-cream-surface/65 p-3.5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-teak" aria-hidden="true" />
                <p className="text-xs font-bold text-walnut">
                  Size & Custom Measurements (साइज और लंबाई-चौड़ाई)
                </p>
              </div>
              <div className="inline-flex rounded-lg border border-cream-border bg-cream p-0.5 text-[11px]">
                <button
                  type="button"
                  onClick={() => setSizeTab('preset')}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    sizeTab === 'preset'
                      ? 'bg-walnut text-cream'
                      : 'text-walnut-muted hover:text-walnut'
                  }`}
                >
                  Preset Sizes
                </button>
                <button
                  type="button"
                  onClick={() => setSizeTab('custom')}
                  className={`rounded-md px-2.5 py-1 font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    sizeTab === 'custom'
                      ? 'bg-walnut text-cream'
                      : 'text-walnut-muted hover:text-walnut'
                  }`}
                >
                  Custom Size (Enter Feet)
                </button>
              </div>
            </div>

            {sizeTab === 'preset' ? (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {sizePresets.map((preset) => {
                  const active = selectedPreset === preset.id;
                  const presetPrice = getConfiguredPrice(
                    product.basePrice,
                    selectedGrade,
                    product.category,
                    preset.id
                  );
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelectedPreset(preset.id)}
                      className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-teak bg-cream warm-shadow'
                          : 'border-cream-border bg-cream/65 hover:border-walnut-subtle'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-bold text-walnut">{preset.label}</span>
                        <span className="text-[11px] font-semibold text-teak tabular-nums">
                          {formatINR(presetPrice)}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] font-medium text-walnut-soft tabular-nums">
                        {preset.lengthFt} × {preset.widthFt} × {preset.heightFt} ft
                      </p>
                      <p className="mt-0.5 text-[10.5px] text-walnut-muted leading-snug">
                        {preset.note}
                      </p>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label
                      htmlFor="custom-length-ft"
                      className="block text-[11px] font-semibold text-walnut mb-1"
                    >
                      Length (लंबाई · ft)
                    </label>
                    <input
                      id="custom-length-ft"
                      type="number"
                      min="0.5"
                      max="25"
                      step="0.25"
                      value={customLength}
                      onChange={(e) => setCustomLength(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-sm font-semibold text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-width-ft"
                      className="block text-[11px] font-semibold text-walnut mb-1"
                    >
                      Width / Depth (चौड़ाई · ft)
                    </label>
                    <input
                      id="custom-width-ft"
                      type="number"
                      min="0.15"
                      max="15"
                      step="0.25"
                      value={customWidth}
                      onChange={(e) => setCustomWidth(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-sm font-semibold text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="custom-height-ft"
                      className="block text-[11px] font-semibold text-walnut mb-1"
                    >
                      Height (ऊँचाई · ft)
                    </label>
                    <input
                      id="custom-height-ft"
                      type="number"
                      min="0.5"
                      max="15"
                      step="0.25"
                      value={customHeight}
                      onChange={(e) => setCustomHeight(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-sm font-semibold text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                </div>
                <p className="text-[11px] text-walnut-muted tabular-nums">
                  Auto-calculated for{' '}
                  <span className="font-semibold text-walnut">
                    {formatDimensionsFeet(activeDimensionsFt)}
                  </span>{' '}
                  · Est. <span className="font-semibold text-walnut">{estimatedCft.toFixed(1)} CFT</span>{' '}
                  in {gradeSpec.code} ={' '}
                  <span className="font-bold text-teak">{formatINR(unitPrice)}</span>
                </p>
              </div>
            )}
          </div>

          {/* 2. TARGET BUDGET INPUT & INSTANT MATCH INDICATOR */}
          <div className="mt-3.5 rounded-xl border border-cream-border bg-cream-surface/50 p-3.5 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor="target-budget-input"
                className="flex items-center gap-1.5 text-xs font-bold text-walnut"
              >
                <IndianRupee className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                Your Target Budget (₹) — Optional
              </label>
              <div className="flex flex-wrap items-center gap-1.5">
                {BUDGET_PRESETS.map((preset) => {
                  const active = parsedBudget === preset.value;
                  return (
                    <button
                      key={preset.label}
                      type="button"
                      onClick={() => setBudgetInput(String(preset.value))}
                      className={`rounded-md border px-2 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        active
                          ? 'border-teak bg-teak text-cream'
                          : 'border-cream-border bg-cream text-walnut-soft hover:border-walnut-subtle'
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-walnut-muted">
                  ₹
                </span>
                <input
                  id="target-budget-input"
                  type="number"
                  min="3000"
                  step="500"
                  value={budgetInput}
                  onChange={(e) => setBudgetInput(e.target.value)}
                  placeholder="Enter your custom budget (e.g., 25000)"
                  className="w-full rounded-lg border border-cream-border bg-cream pl-7 pr-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle/75 tabular-nums focus:border-teak focus:outline-none"
                />
              </div>
              {budgetInput && (
                <button
                  type="button"
                  onClick={() => setBudgetInput('')}
                  className="rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-xs font-medium text-walnut-muted hover:text-walnut cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>

            {budgetFeedback && (
              <div
                role="status"
                className={`rounded-lg border px-3 py-2.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  budgetFeedback.fits
                    ? 'border-moss/30 bg-moss-bg text-moss'
                    : 'border-teak/35 bg-cream text-walnut'
                }`}
              >
                <div className="flex items-start gap-2">
                  {budgetFeedback.fits ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-moss" aria-hidden="true" />
                  ) : (
                    <Sparkles className="h-4 w-4 shrink-0 mt-0.5 text-teak" aria-hidden="true" />
                  )}
                  <div>
                    <p className="font-semibold leading-snug">{budgetFeedback.headline}</p>
                    <p
                      className={`mt-0.5 text-[11px] leading-snug ${
                        budgetFeedback.fits ? 'text-moss/90' : 'text-walnut-muted'
                      }`}
                    >
                      {budgetFeedback.detail}
                    </p>
                  </div>
                </div>
                {!budgetFeedback.fits &&
                  (budgetFeedback.suggestedGrade || budgetFeedback.suggestedPreset) && (
                    <button
                      type="button"
                      onClick={applyBudgetSuggestion}
                      className="rounded-md bg-teak px-3 py-1.5 text-[11px] font-semibold text-cream hover:bg-teak-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-center"
                    >
                      Apply Suggested Fit
                    </button>
                  )}
              </div>
            )}
          </div>

          {/* 3. WOOD GRADE SELECTOR */}
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold text-walnut">
                Select Wood Grade (लकड़ी का दर्जा चुनें):
              </p>
              <span className="text-[11px] text-walnut-muted tabular-nums">
                {gradeSpec.moisture}
              </span>
            </div>
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-3 gap-2">
              {WOOD_GRADES.map((g) => {
                const active = selectedGrade === g.id;
                const priceForGrade = getConfiguredPrice(
                  product.basePrice,
                  g.id,
                  product.category,
                  activeSizeMode,
                  activeDimensionsFt
                );
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setSelectedGrade(g.id)}
                    className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-teak bg-cream-surface warm-shadow'
                        : 'border-cream-border bg-cream hover:border-walnut-subtle'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-walnut">{g.code}</span>
                      <span className="text-[11px] font-semibold text-teak tabular-nums">
                        {g.priceDeltaLabel}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] font-medium text-walnut-soft truncate">
                      {g.id === 'grade-a-plus'
                        ? 'Burma Teak / CP Sagwan'
                        : g.id === 'grade-a'
                          ? 'Seasoned Sheesham'
                          : 'Solid Wood + Marine Ply'}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-walnut tabular-nums">
                      {formatINR(priceForGrade)} · {g.warrantyYears} Yr
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. POLISH FINISH & WHERE TO BUILD */}
          <div className="mt-4 grid grid-cols-1 gap-3.5">
            <div>
              <p className="text-xs font-semibold text-walnut">
                4-Coat Polish Finish:{' '}
                <span className="font-normal text-walnut-muted">{selectedFinish}</span>
              </p>
              <div className="mt-1.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
                {POLISH_FINISHES.map((opt) => {
                  const active = selectedFinish === opt.name;
                  return (
                    <button
                      key={opt.name}
                      type="button"
                      onClick={() => setSelectedFinish(opt.name)}
                      className={`flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-teak bg-cream-surface text-walnut font-semibold'
                          : 'border-cream-border bg-cream text-walnut-muted hover:border-walnut-subtle'
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full shrink-0 border border-walnut/20"
                        style={{ backgroundColor: opt.swatch }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{opt.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-walnut">Where to Build:</p>
              <div className="mt-1.5 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {(['workshop', 'onsite'] as ManufacturingMode[]).map((mode) => {
                  const active = manufacturingMode === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setManufacturingMode(mode)}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-teak bg-cream-surface text-walnut font-semibold'
                          : 'border-cream-border bg-cream text-walnut-muted hover:border-walnut-subtle'
                      }`}
                    >
                      {MANUFACTURING_MODE_LABELS[mode]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. DETAIL TABS */}
          <div className="mt-4 flex items-center gap-1 rounded-lg bg-cream-surface p-1 border border-cream-border">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'overview'
                  ? 'bg-walnut text-cream'
                  : 'text-walnut-soft hover:text-walnut'
              }`}
            >
              Overview & Dimensions
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('materials')}
              className={`flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === 'materials'
                  ? 'bg-walnut text-cream'
                  : 'text-walnut-soft hover:text-walnut'
              }`}
            >
              Materials & Delivery Breakdown
            </button>
          </div>

          {activeTab === 'overview' ? (
            <div className="mt-4 space-y-3.5">
              <p className="text-sm leading-relaxed text-walnut-soft">{product.description}</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 border-y border-cream-border py-3 text-xs">
                <div>
                  <dt className="text-walnut-muted">Selected Size</dt>
                  <dd className="mt-0.5 font-medium text-walnut">{activeSizeSummary}</dd>
                </div>
                <div>
                  <dt className="text-walnut-muted">Master Karigar</dt>
                  <dd className="mt-0.5 font-medium text-walnut">{product.karigarName}</dd>
                </div>
                <div>
                  <dt className="text-walnut-muted">Standard Reference Spec</dt>
                  <dd className="mt-0.5 font-medium text-walnut">{product.dimensions}</dd>
                </div>
                <div>
                  <dt className="text-walnut-muted">Workshop Lead Time</dt>
                  <dd className="mt-0.5 font-medium text-walnut">{product.leadTime}</dd>
                </div>
              </dl>

              <ul className="space-y-1.5 text-xs text-walnut-soft">
                {product.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <ShieldCheck
                      className="h-3.5 w-3.5 shrink-0 mt-0.5 text-teak"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-lg border border-cream-border bg-cream-surface/65 p-3.5 space-y-2.5">
                <div className="flex items-start gap-2.5">
                  <Layers className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-walnut">
                      Timber Volume & Grade (कितनी लकड़ी लगी है)
                    </p>
                    <p className="text-walnut-soft mt-0.5">
                      <span className="font-semibold tabular-nums">
                        {estimatedCft.toFixed(1)} CFT
                      </span>{' '}
                      in {gradeSpec.code} ({gradeSpec.timbers}) · {gradeSpec.moisture}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-cream-border/70 pt-2.5">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-walnut">Plywood & Backing (प्लाईवुड व बोर्ड)</p>
                    <p className="text-walnut-soft mt-0.5">
                      {product.materialsUsed.plywoodBacking}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-cream-border/70 pt-2.5">
                  <Hammer className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-walnut">Joinery & Adhesive (जोड़ और गोंद)</p>
                    <p className="text-walnut-soft mt-0.5">
                      {product.materialsUsed.joineryAdhesive}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 border-t border-cream-border/70 pt-2.5">
                  <Wrench className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-walnut">Hardware & Fittings (कब्जे व चैनल)</p>
                    <p className="text-walnut-soft mt-0.5">{product.materialsUsed.hardware}</p>
                  </div>
                </div>

                {product.materialsUsed.cushioning && (
                  <div className="flex items-start gap-2.5 border-t border-cream-border/70 pt-2.5">
                    <Check className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-walnut">
                        Cushioning & Upholstery (गद्दी व कपड़ा)
                      </p>
                      <p className="text-walnut-soft mt-0.5">{product.materialsUsed.cushioning}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start gap-2.5 border-t border-cream-border/70 pt-2.5">
                  <Check className="h-4 w-4 shrink-0 text-teak mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-walnut">Polish & Finish (पॉलिश और कोटिंग)</p>
                    <p className="text-walnut-soft mt-0.5">
                      Selected: <span className="font-semibold text-walnut">{selectedFinish}</span>{' '}
                      — {product.materialsUsed.polishCoating}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div className="rounded-lg border border-cream-border bg-cream p-2.5">
                  <div className="flex items-center gap-1.5 font-semibold text-walnut">
                    <PackageCheck className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                    <span>3-Layer Pack</span>
                  </div>
                  <p className="mt-1 text-[11px] text-walnut-muted leading-snug">
                    Foam wrap, corner guards & waterproof stretch film.
                  </p>
                </div>
                <div className="rounded-lg border border-cream-border bg-cream p-2.5">
                  <div className="flex items-center gap-1.5 font-semibold text-walnut">
                    <Truck className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                    <span>Repeat Benefit</span>
                  </div>
                  <p className="mt-1 text-[11px] text-walnut-muted leading-snug">
                    Repeat buyers save {settings.repeatDiscountMin}%–{settings.repeatDiscountMax}% OFF delivery charges.
                  </p>
                </div>
                <div className="rounded-lg border border-cream-border bg-cream p-2.5">
                  <div className="flex items-center gap-1.5 font-semibold text-walnut">
                    <Wrench className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                    <span>Free Assembly</span>
                  </div>
                  <p className="mt-1 text-[11px] text-walnut-muted leading-snug">
                    {product.deliveryNote}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* 6. QUANTITY & BOOKING ACTIONS */}
          <div className="mt-5 pt-4 border-t border-cream-border space-y-2.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center rounded-lg border border-cream-border bg-cream-surface">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-walnut hover:bg-cream-deep rounded-l-lg cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-3 text-sm font-semibold tabular-nums text-walnut">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="p-2.5 text-walnut hover:bg-cream-deep rounded-r-lg cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  added ? 'bg-moss text-cream' : 'bg-teak text-cream hover:bg-teak-hover'
                }`}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added Size & Spec to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Add to Cart · {formatINR(unitPrice * quantity)}
                  </>
                )}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <a
                href={directWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  addInquiry({
                    source: 'Product WhatsApp',
                    customerName: 'WhatsApp Product Buyer',
                    phone: 'Via WhatsApp Chat',
                    selectedFurniture: `${product.name} (${gradeSpec.code} · Qty ${quantity})`,
                    dimensions: activeSizeSummary,
                    targetBudget:
                      parsedBudget > 0
                        ? `${formatINR(parsedBudget)} (Est. ${formatINR(unitPrice * quantity)})`
                        : formatINR(unitPrice * quantity),
                    notes: `Polish: ${selectedFinish} · Build: ${MANUFACTURING_MODE_LABELS[manufacturingMode]} · Karigar: ${product.karigarName}`,
                  });
                }}
                className="sm:col-span-8 inline-flex items-center justify-center gap-2 rounded-lg bg-walnut px-4 py-2.5 text-xs font-semibold text-cream hover:bg-walnut-soft transition-colors text-center"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 text-amber" aria-hidden="true" />
                <span>Book This Size & Budget on WhatsApp ({settings.whatsappPhone})</span>
              </a>

              <button
                type="button"
                onClick={() => onCustomize(product)}
                className="sm:col-span-4 inline-flex items-center justify-center gap-1.5 rounded-lg border border-cream-border bg-cream-surface/70 px-3 py-2.5 text-xs font-semibold text-walnut hover:bg-cream-deep/70 transition-colors whitespace-nowrap cursor-pointer"
              >
                <Ruler className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                Full Custom Brief
              </button>
            </div>
          </div>
        </div>

        {/* 7. MORE DESIGNS IN THIS CATEGORY CLICKABLE STRIP */}
        {siblingDesigns.length > 0 && (
          <div className="lg:col-span-12 border-t border-cream-border bg-cream-surface/75 p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.1em] text-teak">
                  More Designs in {product.category}
                </p>
                <p className="text-xs text-walnut-muted mt-0.5">
                  Switch between all 5 handcrafted designs in this category without closing this
                  window.
                </p>
              </div>
              <span className="text-xs font-medium text-walnut-muted tabular-nums">
                5 Unique Designs Total
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {siblingDesigns.map((sibling) => {
                const siblingPrice = getConfiguredPrice(
                  sibling.basePrice,
                  sibling.defaultGrade,
                  sibling.category,
                  'medium'
                );
                return (
                  <button
                    key={sibling.id}
                    type="button"
                    onClick={() => onSelectProduct(sibling)}
                    className="group flex flex-col overflow-hidden rounded-lg border border-cream-border bg-cream text-left transition-all duration-150 hover:border-teak hover:-translate-y-0.5 cursor-pointer"
                  >
                    <div className="h-24 w-full overflow-hidden bg-cream-surface">
                      <ProductVisual
                        product={sibling}
                        className="h-24 w-full"
                        imgClassName="h-24 w-full object-cover transition-transform duration-200 group-hover:scale-[1.04]"
                      />
                    </div>
                    <div className="p-2.5 flex-1 flex flex-col justify-between">
                      <p className="font-serif text-xs font-semibold text-walnut leading-snug line-clamp-2 group-hover:text-teak transition-colors">
                        {sibling.name}
                      </p>
                      <p className="mt-1.5 text-xs font-semibold text-teak tabular-nums">
                        {formatINR(siblingPrice)}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
