import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DimensionFeet,
  formatDimensionsFeet,
  getCategorySizePresets,
  getConfiguredPrice,
  getEstimatedCft,
  MANUFACTURING_MODE_LABELS,
  ManufacturingMode,
  SizeMode,
  WOOD_GRADE_MAP,
  WoodGradeId,
} from '../data/pricing';
import { PolishFinish, Product, PRODUCTS } from '../data/products';
import { useStore } from './StoreContext';

const CART_STORAGE_KEY = 'dhanbad_woodcraft_cart_v4';

export interface StoredCartItem {
  key: string;
  productId: string;
  selectedGrade: WoodGradeId;
  selectedFinish: PolishFinish;
  sizeMode: SizeMode;
  dimensionsFt: DimensionFeet;
  sizeSummary: string;
  targetBudget?: number;
  unitPrice: number;
  quantity: number;
  manufacturingMode: ManufacturingMode;
}

export interface HydratedCartItem extends StoredCartItem {
  product: Product;
  lineTotal: number;
  estimatedCft: number;
  gradeLabel: string;
  warrantyLabel: string;
  manufacturingLabel: string;
}

export interface AddToCartOptions {
  grade?: WoodGradeId;
  finish?: PolishFinish;
  quantity?: number;
  manufacturingMode?: ManufacturingMode;
  sizeMode?: SizeMode;
  dimensionsFt?: DimensionFeet;
  targetBudget?: number;
}

interface CartContextValue {
  items: HydratedCartItem[];
  totalCount: number;
  subtotal: number;
  isOpen: boolean;
  lastAddedMessage: string | null;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, options?: AddToCartOptions) => void;
  updateQuantity: (key: string, quantity: number) => void;
  updateManufacturingMode: (key: string, mode: ManufacturingMode) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function normalizeFinish(value: unknown): PolishFinish {
  if (
    value === 'Honey Oak' ||
    value === 'Royal Walnut' ||
    value === 'Natural Teak' ||
    value === 'Rosewood'
  ) {
    return value;
  }
  return 'Honey Oak';
}

function normalizeGrade(value: unknown): WoodGradeId {
  if (value === 'grade-a-plus' || value === 'grade-a' || value === 'grade-b') {
    return value;
  }
  return 'grade-a';
}

function normalizeMode(value: unknown): ManufacturingMode {
  return value === 'onsite' ? 'onsite' : 'workshop';
}

function normalizeSizeMode(value: unknown): SizeMode {
  if (value === 'small' || value === 'medium' || value === 'large' || value === 'custom') {
    return value;
  }
  return 'medium';
}

function resolveDimensions(
  category: string,
  sizeMode: SizeMode,
  custom?: Partial<DimensionFeet>
): { dimensionsFt: DimensionFeet; sizeSummary: string } {
  const presets = getCategorySizePresets(category);
  if (sizeMode !== 'custom') {
    const preset = presets.find((p) => p.id === sizeMode) ?? presets[1];
    const dims: DimensionFeet = {
      lengthFt: preset.lengthFt,
      widthFt: preset.widthFt,
      heightFt: preset.heightFt,
    };
    return {
      dimensionsFt: dims,
      sizeSummary: `${preset.label} · ${formatDimensionsFeet(dims)}`,
    };
  }

  const standard = presets.find((p) => p.id === 'medium') ?? presets[1];
  const dims: DimensionFeet = {
    lengthFt: Math.max(0.5, Number(custom?.lengthFt) || standard.lengthFt),
    widthFt: Math.max(0.15, Number(custom?.widthFt) || standard.widthFt),
    heightFt: Math.max(0.5, Number(custom?.heightFt) || standard.heightFt),
  };
  return {
    dimensionsFt: dims,
    sizeSummary: `Custom · ${formatDimensionsFeet(dims)}`,
  };
}

function makeCartKey(
  productId: string,
  grade: WoodGradeId,
  finish: PolishFinish,
  mode: ManufacturingMode,
  sizeMode: SizeMode,
  dims: DimensionFeet
): string {
  const dimSig = `${dims.lengthFt}x${dims.widthFt}x${dims.heightFt}`;
  return `${productId}__${grade}__${finish}__${mode}__${sizeMode}__${dimSig}`;
}

function loadStoredCart(catalog: Product[]): StoredCartItem[] {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return [];
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const deduped = new Map<string, StoredCartItem>();

    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const record = entry as Record<string, unknown>;
      const productId = typeof record.productId === 'string' ? record.productId : '';
      const product = catalog.find((p) => p.id === productId);
      if (!product) continue;

      const selectedGrade = normalizeGrade(record.selectedGrade ?? record.grade);
      const selectedFinish = normalizeFinish(record.selectedFinish ?? record.finish);
      const manufacturingMode = normalizeMode(record.manufacturingMode);
      const sizeMode = normalizeSizeMode(record.sizeMode);
      const rawDims =
        record.dimensionsFt && typeof record.dimensionsFt === 'object'
          ? (record.dimensionsFt as Partial<DimensionFeet>)
          : undefined;
      const { dimensionsFt, sizeSummary } = resolveDimensions(product.category, sizeMode, rawDims);

      const rawQty = Number(record.quantity);
      const quantity = Number.isFinite(rawQty) && rawQty > 0 ? Math.min(20, Math.floor(rawQty)) : 1;

      const rawBudget = Number(record.targetBudget);
      const targetBudget = Number.isFinite(rawBudget) && rawBudget > 0 ? Math.round(rawBudget) : undefined;

      const unitPrice = getConfiguredPrice(
        product.basePrice,
        selectedGrade,
        product.category,
        sizeMode,
        dimensionsFt
      );
      const key = makeCartKey(
        product.id,
        selectedGrade,
        selectedFinish,
        manufacturingMode,
        sizeMode,
        dimensionsFt
      );

      const existing = deduped.get(key);
      if (existing) {
        deduped.set(key, {
          ...existing,
          quantity: Math.min(20, existing.quantity + quantity),
          targetBudget: targetBudget ?? existing.targetBudget,
        });
      } else {
        deduped.set(key, {
          key,
          productId: product.id,
          selectedGrade,
          selectedFinish,
          sizeMode,
          dimensionsFt,
          sizeSummary,
          targetBudget,
          unitPrice,
          quantity,
          manufacturingMode,
        });
      }
    }

    return Array.from(deduped.values());
  } catch {
    try {
      window.localStorage.removeItem(CART_STORAGE_KEY);
    } catch {
      // Ignore storage restrictions
    }
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const { products, settings } = useStore();
  const [rawItems, setRawItems] = useState<StoredCartItem[]>(() =>
    loadStoredCart(products.length > 0 ? products : PRODUCTS)
  );
  const [isOpen, setIsOpen] = useState(false);
  const [lastAddedMessage, setLastAddedMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(rawItems));
    } catch {
      // Ignore private-mode or quota errors gracefully
    }
  }, [rawItems]);

  useEffect(() => {
    if (!lastAddedMessage) return;
    const timer = window.setTimeout(() => setLastAddedMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [lastAddedMessage]);

  const items = useMemo<HydratedCartItem[]>(() => {
    return rawItems
      .map((entry) => {
        const product = products.find((p) => p.id === entry.productId);
        if (!product) return null;
        const unitPrice = getConfiguredPrice(
          product.basePrice,
          entry.selectedGrade,
          product.category,
          entry.sizeMode,
          entry.dimensionsFt
        );
        const estimatedCft = getEstimatedCft(
          product.cftUsed,
          product.category,
          entry.sizeMode,
          entry.dimensionsFt
        );
        const gradeSpec = WOOD_GRADE_MAP[entry.selectedGrade];
        return {
          ...entry,
          product,
          unitPrice,
          lineTotal: unitPrice * entry.quantity,
          estimatedCft,
          gradeLabel: gradeSpec.shortLabel,
          warrantyLabel: gradeSpec.warrantyLabel,
          manufacturingLabel: MANUFACTURING_MODE_LABELS[entry.manufacturingMode],
        };
      })
      .filter((entry): entry is HydratedCartItem => entry !== null);
  }, [rawItems, products, settings.gradeMultipliers]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.lineTotal, 0),
    [items]
  );

  const addToCart = (product: Product, options?: AddToCartOptions) => {
    const selectedGrade = options?.grade ?? product.defaultGrade;
    const selectedFinish = options?.finish ?? product.defaultPolish;
    const manufacturingMode = options?.manufacturingMode ?? 'workshop';
    const sizeMode = options?.sizeMode ?? 'medium';
    const { dimensionsFt, sizeSummary } = resolveDimensions(
      product.category,
      sizeMode,
      options?.dimensionsFt
    );
    const targetBudget =
      options?.targetBudget && options.targetBudget > 0
        ? Math.round(options.targetBudget)
        : undefined;
    const qty = Math.max(1, Math.min(20, Math.floor(options?.quantity ?? 1)));
    const unitPrice = getConfiguredPrice(
      product.basePrice,
      selectedGrade,
      product.category,
      sizeMode,
      dimensionsFt
    );
    const key = makeCartKey(
      product.id,
      selectedGrade,
      selectedFinish,
      manufacturingMode,
      sizeMode,
      dimensionsFt
    );

    setRawItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? {
                ...item,
                unitPrice,
                quantity: Math.min(20, item.quantity + qty),
                targetBudget: targetBudget ?? item.targetBudget,
              }
            : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          selectedGrade,
          selectedFinish,
          sizeMode,
          dimensionsFt,
          sizeSummary,
          targetBudget,
          unitPrice,
          quantity: qty,
          manufacturingMode,
        },
      ];
    });

    const gradeCode = WOOD_GRADE_MAP[selectedGrade].code;
    const sizeShort = sizeMode === 'custom' ? 'Custom Size' : sizeMode.toUpperCase();
    setLastAddedMessage(`Added ${product.name} (${gradeCode} · ${sizeShort}) to cart`);
  };

  const updateQuantity = (key: string, quantity: number) => {
    if (quantity <= 0) {
      setRawItems((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setRawItems((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: Math.min(20, quantity) } : item
      )
    );
  };

  const updateManufacturingMode = (key: string, mode: ManufacturingMode) => {
    setRawItems((prev) => {
      const target = prev.find((item) => item.key === key);
      if (!target || target.manufacturingMode === mode) return prev;

      const nextKey = makeCartKey(
        target.productId,
        target.selectedGrade,
        target.selectedFinish,
        mode,
        target.sizeMode,
        target.dimensionsFt
      );
      const duplicate = prev.find((item) => item.key === nextKey);

      if (duplicate) {
        return prev
          .filter((item) => item.key !== key)
          .map((item) =>
            item.key === nextKey
              ? { ...item, quantity: Math.min(20, item.quantity + target.quantity) }
              : item
          );
      }

      return prev.map((item) =>
        item.key === key ? { ...item, key: nextKey, manufacturingMode: mode } : item
      );
    });
  };

  const removeItem = (key: string) => {
    setRawItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => {
    setRawItems([]);
  };

  const value: CartContextValue = {
    items,
    totalCount,
    subtotal,
    isOpen,
    lastAddedMessage,
    openCart: () => setIsOpen(true),
    closeCart: () => setIsOpen(false),
    addToCart,
    updateQuantity,
    updateManufacturingMode,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
