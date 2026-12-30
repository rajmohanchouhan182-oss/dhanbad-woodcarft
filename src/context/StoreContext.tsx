import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  BRAND,
  buildWhatsAppUrl,
  normalizeWhatsAppDigits,
  setRuntimeWhatsAppNumber,
} from '../data/brand';
import {
  DEFAULT_PRICING_CONFIG,
  setRuntimePricingConfig,
  WoodGradeId,
} from '../data/pricing';
import {
  CATEGORY_OVERVIEWS,
  Category,
  PolishFinish,
  Product,
  PRODUCTS as DEFAULT_PRODUCTS,
} from '../data/products';

export const PRODUCTS_STORAGE_KEY = 'dwc_products_v1';
export const INQUIRIES_STORAGE_KEY = 'dwc_inquiries_v1';
export const SETTINGS_STORAGE_KEY = 'dwc_settings_v1';

export type InquiryStatus = 'New' | 'In Progress' | 'Completed';
export type InquirySource =
  | 'Contact Form'
  | 'Product WhatsApp'
  | 'Cart WhatsApp'
  | 'Custom Studio';

export interface CustomerInquiry {
  id: string;
  createdAt: string;
  source: InquirySource;
  customerName: string;
  phone: string;
  selectedFurniture: string;
  dimensions: string;
  targetBudget: string;
  notes?: string;
  status: InquiryStatus;
}

export interface StoreSettings {
  contactPhone: string;
  whatsappPhone: string;
  contactEmail: string;
  workshopAddress: string;
  repeatDiscountMin: number;
  repeatDiscountMax: number;
  gradeMultipliers: Record<WoodGradeId, number>;
  adminPin: string;
}

export interface NewProductInput {
  name: string;
  category: Category;
  imageUrl: string;
  basePrice: number;
  woodType: string;
  karigarName: string;
  cftUsed: number;
  dimensions: string;
  defaultGrade?: WoodGradeId;
  description?: string;
}

export interface ProductUpdateInput {
  name?: string;
  category?: Category;
  imageUrl?: string;
  basePrice?: number;
  woodType?: string;
  karigarName?: string;
  cftUsed?: number;
  dimensions?: string;
  defaultGrade?: WoodGradeId;
  description?: string;
}

export interface NewInquiryInput {
  source: InquirySource;
  customerName: string;
  phone: string;
  selectedFurniture: string;
  dimensions: string;
  targetBudget: string;
  notes?: string;
}

export const DEFAULT_STORE_SETTINGS: StoreSettings = {
  contactPhone: BRAND.phoneDisplay,
  whatsappPhone: BRAND.phoneDisplay,
  contactEmail: BRAND.email,
  workshopAddress: BRAND.address,
  repeatDiscountMin: DEFAULT_PRICING_CONFIG.repeatDiscountMin,
  repeatDiscountMax: DEFAULT_PRICING_CONFIG.repeatDiscountMax,
  gradeMultipliers: { ...DEFAULT_PRICING_CONFIG.gradeMultipliers },
  adminPin: 'admin123',
};

const ALL_POLISHES: PolishFinish[] = ['Honey Oak', 'Royal Walnut', 'Natural Teak', 'Rosewood'];

export function sanitizeImageUrl(url: string, fallback: string): string {
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://') ||
    trimmed.startsWith('data:image/')
  ) {
    return trimmed;
  }
  return fallback;
}

function getCategoryFallbackImage(category: Category): string {
  return (
    CATEGORY_OVERVIEWS.find((c) => c.category === category)?.imageUrl ??
    DEFAULT_PRODUCTS[0].imageUrl
  );
}

function loadStoredProducts(): Product[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return [...DEFAULT_PRODUCTS];
    }
    const raw = window.localStorage.getItem(PRODUCTS_STORAGE_KEY);
    if (!raw) return [...DEFAULT_PRODUCTS];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return [...DEFAULT_PRODUCTS];
    }

    const valid = parsed.filter(
      (item): item is Product =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as Product).id === 'string' &&
        typeof (item as Product).name === 'string' &&
        typeof (item as Product).category === 'string' &&
        typeof (item as Product).basePrice === 'number' &&
        Number.isFinite((item as Product).basePrice) &&
        typeof (item as Product).imageUrl === 'string' &&
        Boolean((item as Product).materialsUsed)
    );

    return valid.length > 0 ? valid : [...DEFAULT_PRODUCTS];
  } catch {
    return [...DEFAULT_PRODUCTS];
  }
}

function loadStoredInquiries(): CustomerInquiry[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(INQUIRIES_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CustomerInquiry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof (item as CustomerInquiry).id === 'string' &&
        typeof (item as CustomerInquiry).selectedFurniture === 'string'
    );
  } catch {
    return [];
  }
}

function loadStoredSettings(): StoreSettings {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ...DEFAULT_STORE_SETTINGS };
    }
    const raw = window.localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_STORE_SETTINGS };
    const parsed = JSON.parse(raw) as Partial<StoreSettings>;
    const merged: StoreSettings = {
      contactPhone:
        typeof parsed.contactPhone === 'string' && parsed.contactPhone.trim().length >= 8
          ? parsed.contactPhone.trim()
          : typeof parsed.whatsappPhone === 'string' && parsed.whatsappPhone.trim().length >= 8
            ? parsed.whatsappPhone.trim()
            : DEFAULT_STORE_SETTINGS.contactPhone,
      whatsappPhone:
        typeof parsed.whatsappPhone === 'string' && parsed.whatsappPhone.trim().length >= 8
          ? parsed.whatsappPhone.trim()
          : DEFAULT_STORE_SETTINGS.whatsappPhone,
      contactEmail:
        typeof parsed.contactEmail === 'string' && parsed.contactEmail.trim().length >= 5
          ? parsed.contactEmail.trim()
          : DEFAULT_STORE_SETTINGS.contactEmail,
      workshopAddress:
        typeof parsed.workshopAddress === 'string' && parsed.workshopAddress.trim().length >= 5
          ? parsed.workshopAddress.trim()
          : DEFAULT_STORE_SETTINGS.workshopAddress,
      repeatDiscountMin:
        typeof parsed.repeatDiscountMin === 'number' && Number.isFinite(parsed.repeatDiscountMin)
          ? Math.max(0, Math.min(50, Math.round(parsed.repeatDiscountMin)))
          : DEFAULT_STORE_SETTINGS.repeatDiscountMin,
      repeatDiscountMax:
        typeof parsed.repeatDiscountMax === 'number' && Number.isFinite(parsed.repeatDiscountMax)
          ? Math.max(0, Math.min(60, Math.round(parsed.repeatDiscountMax)))
          : DEFAULT_STORE_SETTINGS.repeatDiscountMax,
      gradeMultipliers: {
        'grade-a-plus':
          Number(parsed.gradeMultipliers?.['grade-a-plus']) ||
          DEFAULT_STORE_SETTINGS.gradeMultipliers['grade-a-plus'],
        'grade-a':
          Number(parsed.gradeMultipliers?.['grade-a']) ||
          DEFAULT_STORE_SETTINGS.gradeMultipliers['grade-a'],
        'grade-b':
          Number(parsed.gradeMultipliers?.['grade-b']) ||
          DEFAULT_STORE_SETTINGS.gradeMultipliers['grade-b'],
      },
      adminPin:
        typeof parsed.adminPin === 'string' && parsed.adminPin.trim().length >= 4
          ? parsed.adminPin.trim()
          : DEFAULT_STORE_SETTINGS.adminPin,
    };

    if (merged.repeatDiscountMax < merged.repeatDiscountMin) {
      merged.repeatDiscountMax = merged.repeatDiscountMin;
    }

    return merged;
  } catch {
    return { ...DEFAULT_STORE_SETTINGS };
  }
}

interface StoreContextValue {
  products: Product[];
  inquiries: CustomerInquiry[];
  settings: StoreSettings;
  addProduct: (input: NewProductInput) => Product;
  updateProduct: (id: string, updates: ProductUpdateInput) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
  addInquiry: (input: NewInquiryInput) => CustomerInquiry;
  updateInquiryStatus: (id: string, status: InquiryStatus) => void;
  deleteInquiry: (id: string) => void;
  updateSettings: (updates: Partial<StoreSettings>) => void;
  resetSettings: () => void;
  buildStoreWhatsAppUrl: (message: string) => string;
  phoneHref: string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(() => loadStoredProducts());
  const [inquiries, setInquiries] = useState<CustomerInquiry[]>(() => loadStoredInquiries());
  const [settings, setSettings] = useState<StoreSettings>(() => {
    const initial = loadStoredSettings();
    setRuntimePricingConfig({
      gradeMultipliers: initial.gradeMultipliers,
      repeatDiscountMin: initial.repeatDiscountMin,
      repeatDiscountMax: initial.repeatDiscountMax,
    });
    setRuntimeWhatsAppNumber(initial.whatsappPhone);
    return initial;
  });

  // Synchronize runtime helpers synchronously whenever settings update
  useEffect(() => {
    setRuntimePricingConfig({
      gradeMultipliers: settings.gradeMultipliers,
      repeatDiscountMin: settings.repeatDiscountMin,
      repeatDiscountMax: settings.repeatDiscountMax,
    });
    setRuntimeWhatsAppNumber(settings.whatsappPhone);
    try {
      window.localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota / private mode
    }
  }, [settings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(products));
    } catch {
      // Ignore storage quota / private mode
    }
  }, [products]);

  useEffect(() => {
    try {
      window.localStorage.setItem(INQUIRIES_STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota / private mode
    }
  }, [inquiries]);

  const addProduct = useCallback((input: NewProductInput): Product => {
    const fallbackImg = getCategoryFallbackImage(input.category);
    const safeImg = sanitizeImageUrl(input.imageUrl, fallbackImg);
    const cft = Math.max(0.5, Number(Number(input.cftUsed).toFixed(1)) || 8.0);
    const price = Math.max(500, Math.round(Number(input.basePrice) || 15000));
    const grade: WoodGradeId = input.defaultGrade ?? 'grade-a';
    const karigar = input.karigarName.trim() || 'Ustad Rameshwar Mistri';
    const wood = input.woodType.trim() || 'Seasoned Rajasthani Sheesham';
    const dims = input.dimensions.trim() || '6.0 × 3.0 × 2.5 ft (L×W×H)';
    const id = `dw-custom-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;

    const created: Product = {
      id,
      name: input.name.trim(),
      category: input.category,
      basePrice: price,
      woodType: wood,
      defaultGrade: grade,
      cftUsed: cft,
      dimensions: dims,
      polishOptions: [...ALL_POLISHES],
      defaultPolish: 'Honey Oak',
      materialsUsed: {
        timberCft: cft,
        timberCftLabel: `${cft.toFixed(1)} CFT Kiln-Seasoned Solid Timber`,
        plywoodBacking: '12mm ISI BWP Marine Gurjan Ply backing',
        joineryAdhesive: 'Fevicol Marine / Fevicol SH Waterproof + Mortise-Tenon Joinery',
        hardware: '304 Stainless Steel hinges & Hettich soft-close channels',
        polishCoating: '4-Coat Asian Paints PU / Melamine protective finish',
      },
      karigarName: karigar,
      karigarRole: 'Senior Master Karigar · Tetulmari Workshop',
      deliveryNote: 'Free padded delivery & on-site master carpenter assembly in Dhanbad.',
      imageUrl: safeImg,
      fallbackImageUrl: fallbackImg,
      featured: false,
      description:
        input.description?.trim() ||
        `Handcrafted ${input.name.trim()} built in ${wood} by ${karigar} at our Tetulmari, Dhanbad workshop.`,
      highlights: [
        `${cft.toFixed(1)} CFT seasoned solid wood`,
        `Master Karigar: ${karigar}`,
        'Fevicol Marine / SH waterproof joinery',
        'Custom feet (L×W×H) sizing available',
      ],
      warranty: grade === 'grade-a-plus' ? '15-Year Termite Warranty' : grade === 'grade-b' ? '5-Year Structural Warranty' : '10-Year Termite Warranty',
      leadTime: '10–14 Working Days',
      availability: 'Made to Order · Tetulmari Workshop',
    };

    setProducts((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateProduct = useCallback((id: string, updates: ProductUpdateInput) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextCategory = updates.category ?? item.category;
        const fallbackImg = getCategoryFallbackImage(nextCategory);
        const nextImage =
          updates.imageUrl !== undefined
            ? sanitizeImageUrl(updates.imageUrl, item.fallbackImageUrl || fallbackImg)
            : item.imageUrl;
        const nextCft =
          updates.cftUsed !== undefined && Number.isFinite(updates.cftUsed)
            ? Math.max(0.5, Number(Number(updates.cftUsed).toFixed(1)))
            : item.cftUsed;
        const nextPrice =
          updates.basePrice !== undefined && Number.isFinite(updates.basePrice)
            ? Math.max(500, Math.round(updates.basePrice))
            : item.basePrice;

        return {
          ...item,
          name: updates.name !== undefined ? updates.name.trim() || item.name : item.name,
          category: nextCategory,
          imageUrl: nextImage,
          fallbackImageUrl: fallbackImg,
          basePrice: nextPrice,
          woodType:
            updates.woodType !== undefined ? updates.woodType.trim() || item.woodType : item.woodType,
          karigarName:
            updates.karigarName !== undefined
              ? updates.karigarName.trim() || item.karigarName
              : item.karigarName,
          cftUsed: nextCft,
          dimensions:
            updates.dimensions !== undefined
              ? updates.dimensions.trim() || item.dimensions
              : item.dimensions,
          defaultGrade: updates.defaultGrade ?? item.defaultGrade,
          description:
            updates.description !== undefined
              ? updates.description.trim() || item.description
              : item.description,
          materialsUsed: {
            ...item.materialsUsed,
            timberCft: nextCft,
            timberCftLabel: `${nextCft.toFixed(1)} CFT Kiln-Seasoned Solid Timber`,
          },
        };
      })
    );
  }, []);

  const deleteProduct = useCallback((id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetProducts = useCallback(() => {
    const fresh = [...DEFAULT_PRODUCTS];
    setProducts(fresh);
    try {
      window.localStorage.setItem(PRODUCTS_STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // Ignore storage error
    }
  }, []);

  const addInquiry = useCallback((input: NewInquiryInput): CustomerInquiry => {
    const created: CustomerInquiry = {
      id: `INQ-${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      source: input.source,
      customerName: input.customerName.trim() || 'Website Visitor',
      phone: input.phone.trim() || 'Not provided',
      selectedFurniture: input.selectedFurniture.trim() || 'General Furniture Inquiry',
      dimensions: input.dimensions.trim() || 'Standard Dimensions',
      targetBudget: input.targetBudget.trim() || 'Not specified',
      notes: input.notes?.trim() || undefined,
      status: 'New',
    };
    setInquiries((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateInquiryStatus = useCallback((id: string, status: InquiryStatus) => {
    setInquiries((prev) =>
      prev.map((inq) => (inq.id === id ? { ...inq, status } : inq))
    );
  }, []);

  const deleteInquiry = useCallback((id: string) => {
    setInquiries((prev) => prev.filter((inq) => inq.id !== id));
  }, []);

  const updateSettings = useCallback((updates: Partial<StoreSettings>) => {
    setSettings((prev) => {
      const nextMin =
        updates.repeatDiscountMin !== undefined
          ? Math.max(0, Math.min(50, Math.round(updates.repeatDiscountMin)))
          : prev.repeatDiscountMin;
      const nextMax =
        updates.repeatDiscountMax !== undefined
          ? Math.max(nextMin, Math.min(60, Math.round(updates.repeatDiscountMax)))
          : Math.max(nextMin, prev.repeatDiscountMax);

      const nextSettings: StoreSettings = {
        contactPhone:
          updates.contactPhone !== undefined && updates.contactPhone.trim().length >= 8
            ? updates.contactPhone.trim()
            : prev.contactPhone,
        whatsappPhone:
          updates.whatsappPhone !== undefined && updates.whatsappPhone.trim().length >= 8
            ? updates.whatsappPhone.trim()
            : prev.whatsappPhone,
        contactEmail:
          updates.contactEmail !== undefined && updates.contactEmail.trim().length >= 5
            ? updates.contactEmail.trim()
            : prev.contactEmail,
        workshopAddress:
          updates.workshopAddress !== undefined && updates.workshopAddress.trim().length >= 5
            ? updates.workshopAddress.trim()
            : prev.workshopAddress,
        repeatDiscountMin: nextMin,
        repeatDiscountMax: nextMax,
        gradeMultipliers: updates.gradeMultipliers
          ? {
              'grade-a-plus': Math.max(0.5, Math.min(3.0, Number(updates.gradeMultipliers['grade-a-plus']) || prev.gradeMultipliers['grade-a-plus'])),
              'grade-a': Math.max(0.5, Math.min(3.0, Number(updates.gradeMultipliers['grade-a']) || prev.gradeMultipliers['grade-a'])),
              'grade-b': Math.max(0.3, Math.min(2.5, Number(updates.gradeMultipliers['grade-b']) || prev.gradeMultipliers['grade-b'])),
            }
          : prev.gradeMultipliers,
        adminPin:
          updates.adminPin !== undefined && updates.adminPin.trim().length >= 4
            ? updates.adminPin.trim()
            : prev.adminPin,
      };

      // Update runtime singletons immediately so sibling renders see latest values right away
      setRuntimePricingConfig({
        gradeMultipliers: nextSettings.gradeMultipliers,
        repeatDiscountMin: nextSettings.repeatDiscountMin,
        repeatDiscountMax: nextSettings.repeatDiscountMax,
      });
      setRuntimeWhatsAppNumber(nextSettings.whatsappPhone);

      return nextSettings;
    });
  }, []);

  const resetSettings = useCallback(() => {
    const fresh = {
      ...DEFAULT_STORE_SETTINGS,
      gradeMultipliers: { ...DEFAULT_STORE_SETTINGS.gradeMultipliers },
    };
    setRuntimePricingConfig({
      gradeMultipliers: fresh.gradeMultipliers,
      repeatDiscountMin: fresh.repeatDiscountMin,
      repeatDiscountMax: fresh.repeatDiscountMax,
    });
    setRuntimeWhatsAppNumber(fresh.whatsappPhone);
    setSettings(fresh);
  }, []);

  const buildStoreWhatsAppUrl = useCallback(
    (message: string) => buildWhatsAppUrl(message, settings.whatsappPhone),
    [settings.whatsappPhone]
  );

  const phoneHref = useMemo(() => {
    const digits = normalizeWhatsAppDigits(settings.contactPhone || settings.whatsappPhone);
    return `tel:+${digits}`;
  }, [settings.contactPhone, settings.whatsappPhone]);

  const value: StoreContextValue = useMemo(
    () => ({
      products,
      inquiries,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
      addInquiry,
      updateInquiryStatus,
      deleteInquiry,
      updateSettings,
      resetSettings,
      buildStoreWhatsAppUrl,
      phoneHref,
    }),
    [
      products,
      inquiries,
      settings,
      addProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
      addInquiry,
      updateInquiryStatus,
      deleteInquiry,
      updateSettings,
      resetSettings,
      buildStoreWhatsAppUrl,
      phoneHref,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return ctx;
}
