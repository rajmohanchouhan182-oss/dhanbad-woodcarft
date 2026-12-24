export type WoodGradeId = 'grade-a-plus' | 'grade-a' | 'grade-b';

export type ManufacturingMode = 'workshop' | 'onsite';

export type CustomerStatus = 'first-time' | 'repeat';

export type SizePresetId = 'small' | 'medium' | 'large';

export type SizeMode = SizePresetId | 'custom';

export interface DimensionFeet {
  lengthFt: number;
  widthFt: number;
  heightFt: number;
}

export interface SizePresetOption {
  id: SizePresetId;
  label: string;
  shortLabel: string;
  lengthFt: number;
  widthFt: number;
  heightFt: number;
  note: string;
  multiplier: number;
}

export interface WoodGradeSpec {
  id: WoodGradeId;
  code: string;
  shortLabel: string;
  fullLabel: string;
  hindiTitle: string;
  timbers: string;
  hindiTimbers: string;
  multiplier: number;
  priceDeltaLabel: string;
  moisture: string;
  warrantyYears: number;
  warrantyLabel: string;
  summary: string;
  bestFor: string;
}

export const WOOD_GRADES: readonly WoodGradeSpec[] = [
  {
    id: 'grade-a-plus',
    code: 'Grade A+',
    shortLabel: 'Grade A+ Burma Teak',
    fullLabel: 'Grade A+ Super-Premium Kiln-Seasoned Heartwood',
    hindiTitle: 'पक्की भीतरी लकड़ी · कच्ची लकड़ी रहित',
    timbers: 'Burma Teak & CP Sagwan',
    hindiTimbers: 'बर्मा सागवान व सीपी सागवान',
    multiplier: 1.2,
    priceDeltaLabel: '+20%',
    moisture: '< 10% Kiln-Seasoned',
    warrantyYears: 15,
    warrantyLabel: '15-Year Termite & Borer Warranty',
    summary:
      '100% pure core heartwood with zero sapwood. Naturally rich in protective teak oils for generational longevity in Jharkhand summers and monsoons.',
    bestFor: 'Master beds, heirloom dining tables, grand Pooja Mandirs & main doors',
  },
  {
    id: 'grade-a',
    code: 'Grade A',
    shortLabel: 'Grade A Seasoned Sheesham',
    fullLabel: 'Grade A Standard Seasoned Solid Wood',
    hindiTitle: 'उच्च घनत्व वाली सीज़न्ड ठोस लकड़ी',
    timbers: 'Rajasthani Sheesham & Indian Teak (Sagwan)',
    hindiTimbers: 'राजस्थानी शीशम व भारतीय सागवान',
    multiplier: 1.0,
    priceDeltaLabel: 'Base Price',
    moisture: '10–12% Air & Kiln Dried',
    warrantyYears: 10,
    warrantyLabel: '10-Year Termite Warranty',
    summary:
      'Dense, interlocked solid hardwood air- and kiln-dried at our Tetulmari yard. The preferred everyday solid-wood benchmark across Dhanbad homes.',
    bestFor: 'All-room solid wood furniture, daily family sofas, desks & wardrobes',
  },
  {
    id: 'grade-b',
    code: 'Grade B',
    shortLabel: 'Grade B Solid Wood + Marine Ply',
    fullLabel: 'Grade B Budget Solid Wood + BWP Marine Ply Hybrid',
    hindiTitle: 'ठोस लकड़ी का फ्रेम + बीडब्ल्यूपी मरीन प्लाई',
    timbers: 'Seasoned Mango Wood & Sal Wood + ISI BWP Marine Ply',
    hindiTimbers: 'सीज़न्ड आम व साल की लकड़ी + मरीन प्लाई',
    multiplier: 0.85,
    priceDeltaLabel: '-15%',
    moisture: '11–13% Seasoned Frame',
    warrantyYears: 5,
    warrantyLabel: '5-Year Termite & Structural Warranty',
    summary:
      'Honest solid Mango or Sal wood structural outer frame paired with 18mm/12mm ISI-marked BWP Marine Gurjan plywood backing and drawer bases—zero particleboard.',
    bestFor: 'Modular kitchens, student study desks, guest rooms & utility storage',
  },
];

export const WOOD_GRADE_MAP: Record<WoodGradeId, WoodGradeSpec> = {
  'grade-a-plus': WOOD_GRADES[0],
  'grade-a': WOOD_GRADES[1],
  'grade-b': WOOD_GRADES[2],
};

export const MANUFACTURING_MODE_LABELS: Record<ManufacturingMode, string> = {
  workshop: 'Built at Dhanbad Workshop',
  onsite: 'On-Site Home Carpentry',
};

export const CUSTOMER_STATUS_LABELS: Record<CustomerStatus, string> = {
  'first-time': 'First-Time Order',
  repeat: 'Repeat Customer (10%–25% OFF on Delivery)',
};

export const CATEGORY_SIZE_PRESETS: Record<string, readonly SizePresetOption[]> = {
  'Sofa Sets': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Compact 3-Seat)',
      lengthFt: 5.5,
      widthFt: 2.6,
      heightFt: 2.8,
      note: 'Compact living room · 66" × 31" × 33"',
      multiplier: 0.84,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard)',
      lengthFt: 6.5,
      widthFt: 2.8,
      heightFt: 2.9,
      note: 'Standard Dhanbad drawing room · 78" × 34" × 35"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Grand Lounge)',
      lengthFt: 8.0,
      widthFt: 3.0,
      heightFt: 3.0,
      note: 'Spacious family lounge · 96" × 36" × 36"',
      multiplier: 1.22,
    },
  ],
  Beds: [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Single / Diwan)',
      lengthFt: 6.5,
      widthFt: 3.5,
      heightFt: 3.2,
      note: 'Single / Guest bedroom · 78" × 42" × 38"',
      multiplier: 0.82,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Queen Standard)',
      lengthFt: 6.5,
      widthFt: 5.0,
      heightFt: 3.6,
      note: 'Standard Queen · 78" × 60" × 43"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (King Maharaja)',
      lengthFt: 6.8,
      widthFt: 6.2,
      heightFt: 4.0,
      note: 'Master King size · 82" × 74" × 48"',
      multiplier: 1.18,
    },
  ],
  'Pooja Mandirs': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Wall / Compact)',
      lengthFt: 1.8,
      widthFt: 1.0,
      heightFt: 2.3,
      note: 'Apartment niche · 22" × 12" × 28"',
      multiplier: 0.8,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard Floor)',
      lengthFt: 2.5,
      widthFt: 1.5,
      heightFt: 4.2,
      note: 'Standard floor devghar · 30" × 18" × 50"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Grand Temple)',
      lengthFt: 3.5,
      widthFt: 1.8,
      heightFt: 5.5,
      note: 'Dedicated pooja room · 42" × 22" × 66"',
      multiplier: 1.25,
    },
  ],
  'Dining Tables': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (4-Seater)',
      lengthFt: 4.0,
      widthFt: 3.0,
      heightFt: 2.5,
      note: '4-Seater compact · 48" × 36" × 30"',
      multiplier: 0.84,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (6-Seater)',
      lengthFt: 5.8,
      widthFt: 3.0,
      heightFt: 2.5,
      note: 'Standard 6-Seater · 70" × 36" × 30"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (8-Seater Banquet)',
      lengthFt: 7.5,
      widthFt: 3.5,
      heightFt: 2.5,
      note: 'Grand 8-Seater · 90" × 42" × 30"',
      multiplier: 1.24,
    },
  ],
  'Study Tables': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Student)',
      lengthFt: 3.3,
      widthFt: 1.7,
      heightFt: 2.5,
      note: 'Compact study desk · 40" × 20" × 30"',
      multiplier: 0.85,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (WFH Standard)',
      lengthFt: 4.5,
      widthFt: 2.2,
      heightFt: 2.5,
      note: 'Standard home office · 54" × 26" × 30"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Executive)',
      lengthFt: 5.5,
      widthFt: 2.5,
      heightFt: 2.6,
      note: 'Executive chamber desk · 66" × 30" × 31"',
      multiplier: 1.22,
    },
  ],
  Wardrobes: [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (2-Door)',
      lengthFt: 3.5,
      widthFt: 1.8,
      heightFt: 6.3,
      note: '2-Door almirah · 42" × 21" × 76"',
      multiplier: 0.82,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (3-Door Standard)',
      lengthFt: 5.0,
      widthFt: 1.9,
      heightFt: 6.5,
      note: 'Standard 3-Door · 60" × 22" × 78"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (4-Door + Loft)',
      lengthFt: 6.8,
      widthFt: 2.0,
      heightFt: 7.5,
      note: 'Full wall closet + loft · 82" × 24" × 90"',
      multiplier: 1.26,
    },
  ],
  Bookshelves: [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (4-Tier)',
      lengthFt: 2.5,
      widthFt: 1.2,
      heightFt: 4.5,
      note: 'Compact book rack · 30" × 14" × 54"',
      multiplier: 0.82,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard Library)',
      lengthFt: 3.2,
      widthFt: 1.3,
      heightFt: 6.2,
      note: 'Standard library case · 38" × 15" × 74"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Double-Bay)',
      lengthFt: 5.0,
      widthFt: 1.4,
      heightFt: 6.5,
      note: 'Wide wall library · 60" × 16" × 78"',
      multiplier: 1.28,
    },
  ],
  'Modular Kitchen & Storage': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Compact Module)',
      lengthFt: 3.0,
      widthFt: 1.5,
      heightFt: 2.8,
      note: 'Compact storage unit · 36" × 18" × 34"',
      multiplier: 0.82,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard Unit)',
      lengthFt: 5.0,
      widthFt: 2.0,
      heightFt: 6.3,
      note: 'Standard crockery/island · 60" × 24" × 76"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Full Kitchen Run)',
      lengthFt: 10.0,
      widthFt: 2.0,
      heightFt: 7.0,
      note: 'Full modular run · 120" × 24" × 84"',
      multiplier: 1.3,
    },
  ],
  'Bedroom Essentials': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Compact)',
      lengthFt: 2.0,
      widthFt: 1.4,
      heightFt: 2.2,
      note: 'Compact bedside/mirror · 24" × 16" × 26"',
      multiplier: 0.84,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard)',
      lengthFt: 3.0,
      widthFt: 1.5,
      heightFt: 4.5,
      note: 'Standard dresser/chest · 36" × 18" × 54"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Grand Vanity)',
      lengthFt: 4.2,
      widthFt: 1.7,
      heightFt: 6.0,
      note: 'Spacious master piece · 50" × 20" × 72"',
      multiplier: 1.22,
    },
  ],
  'Living & Home Utility': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Compact)',
      lengthFt: 3.5,
      widthFt: 1.3,
      heightFt: 1.8,
      note: 'Compact apartment utility · 42" × 16" × 22"',
      multiplier: 0.84,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Standard)',
      lengthFt: 5.0,
      widthFt: 1.5,
      heightFt: 2.2,
      note: 'Standard living piece · 60" × 18" × 26"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Grand Living)',
      lengthFt: 6.5,
      widthFt: 1.7,
      heightFt: 3.2,
      note: 'Wide media/hallway unit · 78" × 20" × 38"',
      multiplier: 1.24,
    },
  ],
  'Doors, Windows & Curtain Fittings': [
    {
      id: 'small',
      label: 'Small',
      shortLabel: 'Small (Single Room)',
      lengthFt: 3.0,
      widthFt: 0.2,
      heightFt: 6.8,
      note: 'Standard room opening · 36" × 1.5" × 81"',
      multiplier: 0.84,
    },
    {
      id: 'medium',
      label: 'Medium (Standard)',
      shortLabel: 'Medium (Main Standard)',
      lengthFt: 3.5,
      widthFt: 0.25,
      heightFt: 7.0,
      note: 'Standard main door/window · 42" × 1.75" × 84"',
      multiplier: 1.0,
    },
    {
      id: 'large',
      label: 'Large',
      shortLabel: 'Large (Double-Leaf)',
      lengthFt: 5.0,
      widthFt: 0.3,
      heightFt: 7.5,
      note: 'Double-leaf grand haveli · 60" × 2" × 90"',
      multiplier: 1.28,
    },
  ],
};

export function getCategorySizePresets(category: string): readonly SizePresetOption[] {
  return CATEGORY_SIZE_PRESETS[category] ?? CATEGORY_SIZE_PRESETS['Living & Home Utility'];
}

export function formatDimensionsFeet(dims: DimensionFeet): string {
  const fmt = (n: number) => Number(n.toFixed(2)).toString();
  return `${fmt(dims.lengthFt)} × ${fmt(dims.widthFt)} × ${fmt(dims.heightFt)} ft (L×W×H)`;
}

export interface RuntimePricingConfig {
  gradeMultipliers: Record<WoodGradeId, number>;
  repeatDiscountMin: number;
  repeatDiscountMax: number;
}

export const DEFAULT_PRICING_CONFIG: RuntimePricingConfig = {
  gradeMultipliers: {
    'grade-a-plus': 1.2,
    'grade-a': 1.0,
    'grade-b': 0.85,
  },
  repeatDiscountMin: 10,
  repeatDiscountMax: 25,
};

let runtimePricingConfig: RuntimePricingConfig = {
  gradeMultipliers: { ...DEFAULT_PRICING_CONFIG.gradeMultipliers },
  repeatDiscountMin: DEFAULT_PRICING_CONFIG.repeatDiscountMin,
  repeatDiscountMax: DEFAULT_PRICING_CONFIG.repeatDiscountMax,
};

export function setRuntimePricingConfig(config: Partial<RuntimePricingConfig>): void {
  const nextMultipliers: Record<WoodGradeId, number> = {
    'grade-a-plus': Math.max(
      0.5,
      Math.min(3.0, Number(config.gradeMultipliers?.['grade-a-plus']) || DEFAULT_PRICING_CONFIG.gradeMultipliers['grade-a-plus'])
    ),
    'grade-a': Math.max(
      0.5,
      Math.min(3.0, Number(config.gradeMultipliers?.['grade-a']) || DEFAULT_PRICING_CONFIG.gradeMultipliers['grade-a'])
    ),
    'grade-b': Math.max(
      0.3,
      Math.min(2.5, Number(config.gradeMultipliers?.['grade-b']) || DEFAULT_PRICING_CONFIG.gradeMultipliers['grade-b'])
    ),
  };

  const minRaw = Number(config.repeatDiscountMin);
  const maxRaw = Number(config.repeatDiscountMax);
  const minVal = Number.isFinite(minRaw) ? Math.max(0, Math.min(50, Math.round(minRaw))) : DEFAULT_PRICING_CONFIG.repeatDiscountMin;
  const maxVal = Number.isFinite(maxRaw) ? Math.max(minVal, Math.min(60, Math.round(maxRaw))) : Math.max(minVal, DEFAULT_PRICING_CONFIG.repeatDiscountMax);

  runtimePricingConfig = {
    gradeMultipliers: nextMultipliers,
    repeatDiscountMin: minVal,
    repeatDiscountMax: maxVal,
  };
}

export function getRuntimePricingConfig(): RuntimePricingConfig {
  return runtimePricingConfig;
}

export function formatGradeDeltaLabel(multiplier: number): string {
  const pct = Math.round((multiplier - 1) * 100);
  if (pct === 0) return 'Base Price';
  return pct > 0 ? `+${pct}%` : `${pct}%`;
}

/**
 * Single-source-of-truth base grade pricing helper shared across Product Cards,
 * Quick-View Modal, Cart Drawer, and WhatsApp Checkout.
 */
export function getFinalPrice(basePrice: number, grade: WoodGradeId): number {
  const mult =
    runtimePricingConfig.gradeMultipliers[grade] ??
    DEFAULT_PRICING_CONFIG.gradeMultipliers[grade] ??
    1.0;
  return Math.round(basePrice * mult);
}

export const calculateItemPrice = getFinalPrice;

/**
 * Computes exact size multiplier for preset ('small' | 'medium' | 'large')
 * or custom feet measurements relative to the category's standard Medium preset.
 */
export function getSizeMultiplier(
  category: string,
  sizeMode: SizeMode,
  customDims?: DimensionFeet
): number {
  const presets = getCategorySizePresets(category);
  if (sizeMode !== 'custom') {
    const matched = presets.find((p) => p.id === sizeMode);
    return matched ? matched.multiplier : 1.0;
  }

  const standard = presets.find((p) => p.id === 'medium') ?? presets[1];
  const l = Math.max(0.5, Number(customDims?.lengthFt) || standard.lengthFt);
  const w = Math.max(0.15, Number(customDims?.widthFt) || standard.widthFt);
  const h = Math.max(0.5, Number(customDims?.heightFt) || standard.heightFt);

  const stdVol = Math.max(0.1, standard.lengthFt * standard.widthFt * standard.heightFt);
  const customVol = l * w * h;
  const volRatio = customVol / stdVol;

  const stdLinear = standard.lengthFt + standard.widthFt + standard.heightFt;
  const customLinear = l + w + h;
  const linearRatio = customLinear / stdLinear;

  // Blended woodworking cost curve: smooth realistic scaling for both volume and surface area
  const blended = 0.55 * volRatio + 0.45 * linearRatio;
  return Math.max(0.65, Math.min(2.35, Number(blended.toFixed(3))));
}

/**
 * Unified configured price combining basePrice, selected Wood Grade, and selected/custom size.
 * For Medium (Standard), matches getFinalPrice(basePrice, grade) to the exact rupee.
 */
export function getConfiguredPrice(
  basePrice: number,
  grade: WoodGradeId,
  category: string,
  sizeMode: SizeMode = 'medium',
  customDims?: DimensionFeet
): number {
  const gradePrice = getFinalPrice(basePrice, grade);
  if (sizeMode === 'medium') return gradePrice;
  const multiplier = getSizeMultiplier(category, sizeMode, customDims);
  return Math.round((gradePrice * multiplier) / 50) * 50;
}

export function getEstimatedCft(
  baseCft: number,
  category: string,
  sizeMode: SizeMode = 'medium',
  customDims?: DimensionFeet
): number {
  if (sizeMode === 'medium') return Number(baseCft.toFixed(1));
  const multiplier = getSizeMultiplier(category, sizeMode, customDims);
  return Math.max(0.5, Number((baseCft * multiplier).toFixed(1)));
}

export interface OrderPricingSummary {
  subtotal: number;
  baseDeliveryCharge: number;
  repeatDiscountPercent: number;
  deliveryDiscount: number;
  finalDeliveryCharge: number;
  grandTotal: number;
}

/**
 * Computes exact delivery charges, Repeat Customer savings (configurable min%–max% OFF delivery),
 * and final payable total so Cart UI and WhatsApp text match to the exact rupee.
 */
export function calculateOrderTotals(
  subtotal: number,
  customerStatus: CustomerStatus
): OrderPricingSummary {
  const cleanSubtotal = Math.max(0, Math.round(subtotal));
  if (cleanSubtotal === 0) {
    return {
      subtotal: 0,
      baseDeliveryCharge: 0,
      repeatDiscountPercent: 0,
      deliveryDiscount: 0,
      finalDeliveryCharge: 0,
      grandTotal: 0,
    };
  }

  const minPct = runtimePricingConfig.repeatDiscountMin;
  const maxPct = runtimePricingConfig.repeatDiscountMax;
  const span = Math.max(0, maxPct - minPct);

  let baseDeliveryCharge = 800;
  let repeatDiscountPercent = minPct;

  if (cleanSubtotal >= 65000) {
    baseDeliveryCharge = 2400;
    repeatDiscountPercent = maxPct;
  } else if (cleanSubtotal >= 35000) {
    baseDeliveryCharge = 1800;
    repeatDiscountPercent = Math.round(minPct + span * 0.67);
  } else if (cleanSubtotal >= 15000) {
    baseDeliveryCharge = 1200;
    repeatDiscountPercent = Math.round(minPct + span * 0.33);
  }

  const deliveryDiscount =
    customerStatus === 'repeat'
      ? Math.round((baseDeliveryCharge * repeatDiscountPercent) / 100)
      : 0;

  const finalDeliveryCharge = baseDeliveryCharge - deliveryDiscount;
  const grandTotal = cleanSubtotal + finalDeliveryCharge;

  return {
    subtotal: cleanSubtotal,
    baseDeliveryCharge,
    repeatDiscountPercent: customerStatus === 'repeat' ? repeatDiscountPercent : 0,
    deliveryDiscount,
    finalDeliveryCharge,
    grandTotal,
  };
}
