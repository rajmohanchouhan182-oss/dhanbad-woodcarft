import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Eye,
  EyeOff,
  Lock,
  LogOut,
  MessageCircle,
  Package,
  Plus,
  RotateCcw,
  Save,
  Search,
  Settings,
  Trash2,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import {
  InquiryStatus,
  sanitizeImageUrl,
  useStore,
} from '../context/StoreContext';
import {
  BRAND,
  buildWhatsAppUrl,
  formatINR,
  normalizeWhatsAppDigits,
} from '../data/brand';
import { formatGradeDeltaLabel, WOOD_GRADES, WoodGradeId } from '../data/pricing';
import { Category, ORDERED_CATEGORIES, Product } from '../data/products';

interface HiddenAdminRouteProps {
  onExitToStore: () => void;
}

type AdminTab = 'products' | 'inquiries' | 'settings';

const REQUIRED_USERNAME = 'aashtha';
const REQUIRED_PASSWORD = 'aashtha123';
const SESSION_KEY = 'dwc_hidden_admin_auth_v1';

interface ProductFormState {
  name: string;
  category: Category;
  imageUrl: string;
  basePrice: string;
  woodType: string;
  karigarName: string;
  cftUsed: string;
  dimensions: string;
  defaultGrade: WoodGradeId;
}

const EMPTY_PRODUCT_FORM: ProductFormState = {
  name: '',
  category: 'Beds',
  imageUrl: '/src/assets/images/product_king_bed_1797179752878.jpg',
  basePrice: '32000',
  woodType: 'Seasoned Rajasthani Sheesham',
  karigarName: 'Ustad Rameshwar Mistri',
  cftUsed: '14.5',
  dimensions: '6.5 × 5.0 × 3.6 ft (L×W×H)',
  defaultGrade: 'grade-a',
};

const INQUIRY_STATUSES: InquiryStatus[] = ['New', 'In Progress', 'Completed'];

function readAuthSession(): boolean {
  try {
    return typeof window !== 'undefined' && window.sessionStorage.getItem(SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

function writeAuthSession(value: boolean): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    if (value) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    } else {
      window.sessionStorage.removeItem(SESSION_KEY);
    }
  } catch {
    // Ignore restricted sessionStorage
  }
}

function formatDateTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export function HiddenAdminRoute({ onExitToStore }: HiddenAdminRouteProps) {
  const {
    products,
    inquiries,
    settings,
    addProduct,
    updateProduct,
    deleteProduct,
    resetProducts,
    updateInquiryStatus,
    deleteInquiry,
    updateSettings,
    resetSettings,
  } = useStore();

  // Authentication gate (blocked until exact username & password entered)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => readAuthSession());
  const [usernameInput, setUsernameInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  // Product Management state
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<'All' | Category>('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<ProductFormState>(EMPTY_PRODUCT_FORM);
  const [addFormError, setAddFormError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ProductFormState>(EMPTY_PRODUCT_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetProducts, setConfirmResetProducts] = useState(false);

  // Inquiries state
  const [statusFilter, setStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [confirmDeleteInquiryId, setConfirmDeleteInquiryId] = useState<string | null>(null);

  // Settings state
  const [phoneInput, setPhoneInput] = useState(settings.contactPhone);
  const [whatsappInput, setWhatsappInput] = useState(settings.whatsappPhone);
  const [emailInput, setEmailInput] = useState(settings.contactEmail);
  const [addressInput, setAddressInput] = useState(settings.workshopAddress);
  const [discountMinInput, setDiscountMinInput] = useState(String(settings.repeatDiscountMin));
  const [discountMaxInput, setDiscountMaxInput] = useState(String(settings.repeatDiscountMax));
  const [multAPlusInput, setMultAPlusInput] = useState(
    String(settings.gradeMultipliers['grade-a-plus'])
  );
  const [multAInput, setMultAInput] = useState(String(settings.gradeMultipliers['grade-a']));
  const [multBInput, setMultBInput] = useState(String(settings.gradeMultipliers['grade-b']));
  const [settingsError, setSettingsError] = useState<string | null>(null);

  const flashBanner = (msg: string) => {
    setBannerMessage(msg);
    window.setTimeout(() => {
      setBannerMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (usernameInput.trim() === REQUIRED_USERNAME && passwordInput === REQUIRED_PASSWORD) {
      writeAuthSession(true);
      setIsAuthenticated(true);
      setUsernameInput('');
      setPasswordInput('');
      setAuthError(null);
      return;
    }
    setAuthError('Access Denied / Invalid Credentials');
  };

  const handleLogout = () => {
    writeAuthSession(false);
    setIsAuthenticated(false);
    setUsernameInput('');
    setPasswordInput('');
    setShowPassword(false);
    setAuthError(null);
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    return products.filter((p) => {
      if (productCategoryFilter !== 'All' && p.category !== productCategoryFilter) {
        return false;
      }
      if (!q) return true;
      return [p.name, p.category, p.woodType, p.karigarName, p.dimensions]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [products, productSearch, productCategoryFilter]);

  const filteredInquiries = useMemo(() => {
    if (statusFilter === 'All') return inquiries;
    return inquiries.filter((inq) => inq.status === statusFilter);
  }, [inquiries, statusFilter]);

  const newInquiryCount = useMemo(
    () => inquiries.filter((inq) => inq.status === 'New').length,
    [inquiries]
  );

  // ==================== BLOCKED LOGIN GATE ====================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream px-4 py-12 text-walnut">
        <div className="w-full max-w-md overflow-hidden rounded-2xl border border-cream-border bg-cream-surface/70 warm-shadow">
          <div className="bg-walnut px-6 py-5 text-cream flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-walnut-soft border border-cream/15 shrink-0">
              <Lock className="h-5 w-5 text-amber" aria-hidden="true" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold leading-tight">Admin Login</h1>
              <p className="text-xs text-amber-soft/85">{BRAND.name}</p>
            </div>
          </div>

          <form onSubmit={handleLoginSubmit} noValidate className="p-6 space-y-4 bg-cream">
            <div>
              <label
                htmlFor="hidden-admin-username"
                className="block text-xs font-semibold text-walnut mb-1.5"
              >
                Username
              </label>
              <input
                id="hidden-admin-username"
                type="text"
                autoComplete="off"
                value={usernameInput}
                onChange={(e) => {
                  setUsernameInput(e.target.value);
                  setAuthError(null);
                }}
                className="w-full rounded-lg border border-cream-border bg-cream-surface/50 px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="hidden-admin-password"
                className="block text-xs font-semibold text-walnut mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="hidden-admin-password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    setAuthError(null);
                  }}
                  className="w-full rounded-lg border border-cream-border bg-cream-surface/50 pl-3.5 pr-10 py-2.5 text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-walnut-muted hover:text-walnut cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
              >
                {authError}
              </p>
            )}

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Sign In</span>
            </button>
          </form>
        </div>

        <button
          type="button"
          onClick={onExitToStore}
          className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-walnut-muted hover:text-walnut transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Return to Storefront</span>
        </button>
      </div>
    );
  }

  // ==================== HANDLERS ====================
  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const basePriceNum = Number(addForm.basePrice);
    const cftNum = Number(addForm.cftUsed);

    if (addForm.name.trim().length < 3) {
      setAddFormError('Please enter a product name (at least 3 characters).');
      return;
    }
    if (!Number.isFinite(basePriceNum) || basePriceNum < 500) {
      setAddFormError('Please enter a valid base price in ₹ (minimum ₹500).');
      return;
    }
    if (!Number.isFinite(cftNum) || cftNum <= 0) {
      setAddFormError('Please enter a valid timber CFT volume.');
      return;
    }

    setAddFormError(null);
    addProduct({
      name: addForm.name,
      category: addForm.category,
      imageUrl: addForm.imageUrl,
      basePrice: basePriceNum,
      woodType: addForm.woodType,
      karigarName: addForm.karigarName,
      cftUsed: cftNum,
      dimensions: addForm.dimensions,
      defaultGrade: addForm.defaultGrade,
    });
    const addedName = addForm.name.trim();
    setAddForm({ ...EMPTY_PRODUCT_FORM, category: addForm.category });
    setShowAddForm(false);
    flashBanner(`Added "${addedName}" to the catalog.`);
  };

  const startEditProduct = (product: Product) => {
    setEditingId(product.id);
    setConfirmDeleteId(null);
    setEditForm({
      name: product.name,
      category: product.category,
      imageUrl: product.imageUrl,
      basePrice: String(product.basePrice),
      woodType: product.woodType,
      karigarName: product.karigarName,
      cftUsed: String(product.cftUsed),
      dimensions: product.dimensions,
      defaultGrade: product.defaultGrade,
    });
  };

  const handleSaveEditProduct = (id: string) => {
    if (!editForm.name.trim()) return;
    const priceNum = Number(editForm.basePrice);
    const cftNum = Number(editForm.cftUsed);
    updateProduct(id, {
      name: editForm.name,
      category: editForm.category,
      imageUrl: editForm.imageUrl,
      basePrice: Number.isFinite(priceNum) && priceNum >= 500 ? priceNum : undefined,
      woodType: editForm.woodType,
      karigarName: editForm.karigarName,
      cftUsed: Number.isFinite(cftNum) && cftNum > 0 ? cftNum : undefined,
      dimensions: editForm.dimensions,
      defaultGrade: editForm.defaultGrade,
    });
    setEditingId(null);
    flashBanner(`Updated "${editForm.name.trim()}".`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneInput.replace(/\D/g, '').length < 10) {
      setSettingsError('Please enter a valid 10-digit phone number.');
      return;
    }
    if (whatsappInput.replace(/\D/g, '').length < 10) {
      setSettingsError('Please enter a valid 10-digit WhatsApp number.');
      return;
    }
    if (!emailInput.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.trim())) {
      setSettingsError('Please enter a valid contact email address.');
      return;
    }
    if (addressInput.trim().length < 8) {
      setSettingsError('Please enter the complete workshop address.');
      return;
    }
    const minDisc = Number(discountMinInput);
    const maxDisc = Number(discountMaxInput);
    const multAPlus = Number(multAPlusInput);
    const multA = Number(multAInput);
    const multB = Number(multBInput);
    if (!Number.isFinite(minDisc) || !Number.isFinite(maxDisc) || minDisc < 0 || maxDisc < minDisc) {
      setSettingsError('Repeat customer discount range must have valid numbers (Max ≥ Min).');
      return;
    }
    if (
      !Number.isFinite(multAPlus) ||
      !Number.isFinite(multA) ||
      !Number.isFinite(multB) ||
      multAPlus < 0.5 ||
      multA < 0.5 ||
      multB < 0.3
    ) {
      setSettingsError('Please enter valid wood grade price multipliers.');
      return;
    }

    setSettingsError(null);
    updateSettings({
      contactPhone: phoneInput.trim(),
      whatsappPhone: whatsappInput.trim(),
      contactEmail: emailInput.trim(),
      workshopAddress: addressInput.trim(),
      repeatDiscountMin: Math.round(minDisc),
      repeatDiscountMax: Math.round(maxDisc),
      gradeMultipliers: {
        'grade-a-plus': multAPlus,
        'grade-a': multA,
        'grade-b': multB,
      },
    });
    flashBanner('Changes saved successfully!');
  };

  const handleResetSettings = () => {
    resetSettings();
    setPhoneInput(BRAND.phoneDisplay);
    setWhatsappInput(BRAND.phoneDisplay);
    setEmailInput(BRAND.email);
    setAddressInput(BRAND.address);
    setDiscountMinInput('10');
    setDiscountMaxInput('15');
    setMultAPlusInput('1.35');
    setMultAInput('1.0');
    setMultBInput('0.82');
    setSettingsError(null);
    flashBanner('Settings restored to default.');
  };

  // ==================== AUTHENTICATED DASHBOARD ====================
  return (
    <div className="min-h-screen bg-cream text-walnut">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-cream-border bg-walnut text-cream shadow-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src="/assets/aistudio/dw_e29efd09.png"
              alt="Dhanbad Woodcraft"
              className="h-8 w-8 rounded-md object-contain bg-cream/95 p-0.5 shrink-0"
            />
            <div className="min-w-0">
              <p className="font-serif text-base sm:text-lg font-bold leading-tight truncate">
                {BRAND.name} — Admin Panel
              </p>
              <p className="text-[11px] text-amber-soft/80 leading-none">Protected Console</p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onExitToStore}
              className="inline-flex items-center gap-1.5 rounded-lg border border-cream/25 bg-walnut-soft px-3.5 py-2 text-xs font-semibold text-cream hover:border-amber transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Storefront</span>
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-lg bg-teak px-3.5 py-2 text-xs font-bold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-4 warm-shadow">
            <p className="text-xs font-semibold text-walnut-muted">Total Products</p>
            <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut tabular-nums">
              {products.length}
            </p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-4 warm-shadow">
            <p className="text-xs font-semibold text-walnut-muted">Categories</p>
            <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut tabular-nums">
              {ORDERED_CATEGORIES.length}
            </p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-4 warm-shadow">
            <p className="text-xs font-semibold text-walnut-muted">Total Inquiries</p>
            <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut tabular-nums">
              {inquiries.length}
            </p>
          </div>
          <div className="rounded-xl border border-cream-border bg-cream-surface/70 p-4 warm-shadow">
            <p className="text-xs font-semibold text-walnut-muted">New Inquiries</p>
            <p className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-teak tabular-nums">
              {newInquiryCount}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="Admin panel sections"
          className="flex flex-wrap items-center gap-2 border-b border-cream-border pb-4"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'products'}
            onClick={() => setActiveTab('products')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'products'
                ? 'bg-walnut text-cream'
                : 'bg-cream-surface border border-cream-border text-walnut-soft hover:bg-cream-deep/60'
            }`}
          >
            <Package className="h-4 w-4" aria-hidden="true" />
            <span>Products ({products.length})</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'inquiries'}
            onClick={() => setActiveTab('inquiries')}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-walnut text-cream'
                : 'bg-cream-surface border border-cream-border text-walnut-soft hover:bg-cream-deep/60'
            }`}
          >
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            <span>Booking & Cart Inquiries ({inquiries.length})</span>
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
            <span>Contact & Settings</span>
          </button>
        </div>

        {/* Status Banner */}
        {bannerMessage && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-800"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{bannerMessage}</span>
          </div>
        )}

        {/* ==================== 1. PRODUCT MANAGEMENT ==================== */}
        {activeTab === 'products' && (
          <div className="space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddForm((prev) => !prev);
                    setAddFormError(null);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-teak px-4 py-2.5 text-xs sm:text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
                >
                  {showAddForm ? (
                    <>
                      <X className="h-4 w-4" aria-hidden="true" />
                      <span>Close Form</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>Add Product</span>
                    </>
                  )}
                </button>

                {confirmResetProducts ? (
                  <div className="inline-flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs">
                    <span className="font-semibold text-red-700">Reset to default 55?</span>
                    <button
                      type="button"
                      onClick={() => {
                        resetProducts();
                        setConfirmResetProducts(false);
                        setEditingId(null);
                        flashBanner('Catalog reset to default 55 products.');
                      }}
                      className="rounded bg-red-700 px-2.5 py-1 font-semibold text-cream cursor-pointer"
                    >
                      Confirm
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetProducts(false)}
                      className="rounded border border-cream-border bg-cream px-2 py-1 text-walnut cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetProducts(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reset Default 55</span>
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-walnut-subtle"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search furniture..."
                    className="w-full sm:w-56 rounded-lg border border-cream-border bg-cream pl-9 pr-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value as 'All' | Category)}
                  aria-label="Filter by category"
                  className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                >
                  <option value="All">All Categories ({products.length})</option>
                  {ORDERED_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Add Product Form */}
            {showAddForm && (
              <form
                onSubmit={handleCreateProduct}
                className="rounded-xl border border-teak/40 bg-cream-surface/75 p-5 sm:p-6 space-y-4 warm-shadow"
              >
                <h2 className="font-serif text-xl font-bold text-walnut">Add New Furniture Item</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Product Name *
                    </label>
                    <input
                      type="text"
                      value={addForm.name}
                      onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                      placeholder="e.g., Royal Teak Diwan"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">Category *</label>
                    <select
                      value={addForm.category}
                      onChange={(e) =>
                        setAddForm({ ...addForm, category: e.target.value as Category })
                      }
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                    >
                      {ORDERED_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Base Price (₹) *
                    </label>
                    <input
                      type="number"
                      min={500}
                      value={addForm.basePrice}
                      onChange={(e) => setAddForm({ ...addForm, basePrice: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">Wood Type</label>
                    <input
                      type="text"
                      value={addForm.woodType}
                      onChange={(e) => setAddForm({ ...addForm, woodType: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Karigar Name
                    </label>
                    <input
                      type="text"
                      value={addForm.karigarName}
                      onChange={(e) => setAddForm({ ...addForm, karigarName: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Default Wood Grade
                    </label>
                    <select
                      value={addForm.defaultGrade}
                      onChange={(e) =>
                        setAddForm({ ...addForm, defaultGrade: e.target.value as WoodGradeId })
                      }
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                    >
                      {WOOD_GRADES.map((g) => (
                        <option key={g.id} value={g.id}>
                          {g.shortLabel} ({formatGradeDeltaLabel(settings.gradeMultipliers[g.id])})
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Timber CFT *
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      min="0.5"
                      value={addForm.cftUsed}
                      onChange={(e) => setAddForm({ ...addForm, cftUsed: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">
                      Dimensions
                    </label>
                    <input
                      type="text"
                      value={addForm.dimensions}
                      onChange={(e) => setAddForm({ ...addForm, dimensions: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-walnut mb-1">Image URL</label>
                    <input
                      type="text"
                      value={addForm.imageUrl}
                      onChange={(e) => setAddForm({ ...addForm, imageUrl: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                </div>

                {addFormError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-semibold text-red-700"
                  >
                    {addFormError}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-walnut px-5 py-2.5 text-sm font-semibold text-cream hover:bg-walnut-soft cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-amber" aria-hidden="true" />
                  <span>Save New Product</span>
                </button>
              </form>
            )}

            {/* Product List */}
            <div className="space-y-3">
              {filteredProducts.map((product) => {
                const isEditing = editingId === product.id;
                const isConfirmDelete = confirmDeleteId === product.id;

                return (
                  <div
                    key={product.id}
                    className="rounded-xl border border-cream-border bg-cream-surface/55 p-4"
                  >
                    {isEditing ? (
                      <div className="space-y-3">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                          <input
                            type="text"
                            value={editForm.name}
                            onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                            placeholder="Product Name"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          />
                          <select
                            value={editForm.category}
                            onChange={(e) =>
                              setEditForm({ ...editForm, category: e.target.value as Category })
                            }
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          >
                            {ORDERED_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                          <input
                            type="number"
                            min={500}
                            value={editForm.basePrice}
                            onChange={(e) =>
                              setEditForm({ ...editForm, basePrice: e.target.value })
                            }
                            placeholder="Base Price (₹)"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                          />
                          <input
                            type="text"
                            value={editForm.woodType}
                            onChange={(e) => setEditForm({ ...editForm, woodType: e.target.value })}
                            placeholder="Wood Type"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          />
                          <input
                            type="text"
                            value={editForm.karigarName}
                            onChange={(e) =>
                              setEditForm({ ...editForm, karigarName: e.target.value })
                            }
                            placeholder="Karigar Name"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          />
                          <input
                            type="text"
                            value={editForm.dimensions}
                            onChange={(e) =>
                              setEditForm({ ...editForm, dimensions: e.target.value })
                            }
                            placeholder="Dimensions"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          />
                          <input
                            type="number"
                            step="0.1"
                            value={editForm.cftUsed}
                            onChange={(e) => setEditForm({ ...editForm, cftUsed: e.target.value })}
                            placeholder="CFT"
                            className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                          />
                          <input
                            type="text"
                            value={editForm.imageUrl}
                            onChange={(e) => setEditForm({ ...editForm, imageUrl: e.target.value })}
                            placeholder="Image URL"
                            className="sm:col-span-2 rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleSaveEditProduct(product.id)}
                            className="inline-flex items-center gap-1 rounded-lg bg-teak px-3.5 py-1.5 text-xs font-semibold text-cream hover:bg-teak-hover cursor-pointer"
                          >
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Save Changes</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="rounded-lg border border-cream-border bg-cream px-3 py-1.5 text-xs font-medium text-walnut cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <img
                            src={sanitizeImageUrl(product.imageUrl, product.fallbackImageUrl)}
                            alt={product.name}
                            onError={(e) => {
                              const img = e.currentTarget;
                              if (img.dataset.fallback !== '1') {
                                img.dataset.fallback = '1';
                                img.src = product.fallbackImageUrl;
                              }
                            }}
                            className="h-16 w-20 rounded-lg object-cover border border-cream-border shrink-0"
                          />
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold uppercase tracking-[0.06em] text-teak">
                              {product.category}
                            </p>
                            <h3 className="font-serif text-base sm:text-lg font-bold text-walnut truncate">
                              {product.name}
                            </h3>
                            <p className="text-xs text-walnut-muted">
                              <span className="font-bold text-walnut tabular-nums">
                                {formatINR(product.basePrice)}
                              </span>{' '}
                              · {product.cftUsed.toFixed(1)} CFT · {product.dimensions}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg border border-walnut/25 bg-cream px-3 py-1.5 text-xs font-semibold text-walnut hover:bg-cream-deep/60 cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                            <span>Edit</span>
                          </button>

                          {isConfirmDelete ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteProduct(product.id);
                                  setConfirmDeleteId(null);
                                  flashBanner(`Deleted "${product.name}".`);
                                }}
                                className="rounded-lg bg-red-700 px-2.5 py-1.5 text-xs font-semibold text-cream cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg border border-cream-border bg-cream px-2 py-1.5 text-xs text-walnut cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(product.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-cream transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {filteredProducts.length === 0 && (
                <div className="rounded-xl border border-cream-border bg-cream-surface/50 p-10 text-center text-sm text-walnut-muted">
                  No furniture items match your filter.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== 2. BOOKING / CART INQUIRY LIST ==================== */}
        {activeTab === 'inquiries' && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...INQUIRY_STATUSES] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    statusFilter === status
                      ? 'bg-walnut text-cream'
                      : 'border border-cream-border bg-cream text-walnut-soft hover:bg-cream-surface'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            {filteredInquiries.length === 0 ? (
              <div className="rounded-xl border border-cream-border bg-cream-surface/55 p-12 text-center">
                <ClipboardList
                  className="mx-auto h-8 w-8 text-walnut-subtle"
                  aria-hidden="true"
                />
                <h2 className="mt-3 font-serif text-xl font-bold text-walnut">
                  No booking or cart inquiries yet
                </h2>
                <p className="mt-1 text-xs sm:text-sm text-walnut-muted">
                  Submissions from the Cart checkout, Contact form, Product WhatsApp, and Custom
                  Studio appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredInquiries.map((inq) => {
                  const isConfirmDelete = confirmDeleteInquiryId === inq.id;
                  const waHref = buildWhatsAppUrl(
                    `Namaste ${inq.customerName}, regarding your ${BRAND.name} inquiry (${inq.id}) for ${inq.selectedFurniture}.`,
                    normalizeWhatsAppDigits(inq.phone)
                  );
                  return (
                    <div
                      key={inq.id}
                      className="rounded-xl border border-cream-border bg-cream-surface/60 p-5 space-y-3"
                    >
                      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-cream-border/80 pb-3">
                        <div>
                          <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-teak">
                            {inq.source} · {inq.id} · {formatDateTime(inq.createdAt)}
                          </p>
                          <h3 className="mt-0.5 font-serif text-lg font-bold text-walnut">
                            {inq.customerName}
                          </h3>
                          <p className="text-xs font-medium text-walnut-soft">
                            {inq.selectedFurniture}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            aria-label={`Status for ${inq.id}`}
                            value={inq.status}
                            onChange={(e) => {
                              updateInquiryStatus(inq.id, e.target.value as InquiryStatus);
                              flashBanner(`Updated ${inq.id} to ${e.target.value}.`);
                            }}
                            className="rounded-lg border border-cream-border bg-cream px-3 py-1.5 text-xs font-bold text-walnut focus:border-teak focus:outline-none cursor-pointer"
                          >
                            {INQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>

                          {inq.phone.replace(/\D/g, '').length >= 10 && (
                            <a
                              href={waHref}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-moss px-3 py-1.5 text-xs font-semibold text-cream hover:opacity-90"
                            >
                              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>WhatsApp</span>
                            </a>
                          )}

                          {isConfirmDelete ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteInquiry(inq.id);
                                  setConfirmDeleteInquiryId(null);
                                }}
                                className="rounded-lg bg-red-700 px-2.5 py-1.5 text-xs font-semibold text-cream cursor-pointer"
                              >
                                Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteInquiryId(null)}
                                className="rounded-lg border border-cream-border bg-cream px-2 py-1.5 text-xs text-walnut cursor-pointer"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteInquiryId(inq.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-700 hover:text-cream transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                        <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                          <span className="text-[10px] font-bold uppercase text-walnut-muted">
                            Phone
                          </span>
                          <p className="mt-0.5 font-medium text-walnut tabular-nums">{inq.phone}</p>
                        </div>
                        <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                          <span className="text-[10px] font-bold uppercase text-walnut-muted">
                            Dimensions
                          </span>
                          <p className="mt-0.5 font-medium text-walnut">{inq.dimensions}</p>
                        </div>
                        <div className="rounded-lg bg-cream border border-cream-border p-2.5">
                          <span className="text-[10px] font-bold uppercase text-walnut-muted">
                            Target Budget
                          </span>
                          <p className="mt-0.5 font-medium text-walnut">{inq.targetBudget}</p>
                        </div>
                      </div>

                      {inq.notes && (
                        <p className="rounded-lg bg-cream border border-cream-border px-3 py-2 text-xs text-walnut-soft">
                          <span className="font-semibold text-walnut">Notes: </span>
                          {inq.notes}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==================== 3. CONTACT & SETTINGS EDITOR ==================== */}
        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="max-w-3xl space-y-6">
            <div className="rounded-xl border border-cream-border bg-cream-surface/65 p-6 space-y-5">
              <h2 className="font-serif text-xl font-bold text-walnut">
                Contact & Storefront Settings
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="admin-call-phone"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Phone Number
                  </label>
                  <input
                    id="admin-call-phone"
                    type="text"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-phone"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    WhatsApp Number
                  </label>
                  <input
                    id="admin-phone"
                    type="text"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-email"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="admin-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="admin-disc-min"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Repeat Disc Min %
                    </label>
                    <input
                      id="admin-disc-min"
                      type="number"
                      min={0}
                      max={50}
                      value={discountMinInput}
                      onChange={(e) => setDiscountMinInput(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-disc-max"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Repeat Disc Max %
                    </label>
                    <input
                      id="admin-disc-max"
                      type="number"
                      min={0}
                      max={60}
                      value={discountMaxInput}
                      onChange={(e) => setDiscountMaxInput(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="admin-address"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Workshop Address
                  </label>
                  <textarea
                    id="admin-address"
                    rows={2}
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-mult-aplus"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade A+ Multiplier
                  </label>
                  <input
                    id="admin-mult-aplus"
                    type="number"
                    step="0.01"
                    min="0.5"
                    max="3"
                    value={multAPlusInput}
                    onChange={(e) => setMultAPlusInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-mult-a"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade A Multiplier
                  </label>
                  <input
                    id="admin-mult-a"
                    type="number"
                    step="0.01"
                    min="0.5"
                    max="3"
                    value={multAInput}
                    onChange={(e) => setMultAInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="admin-mult-b"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade B Multiplier
                  </label>
                  <input
                    id="admin-mult-b"
                    type="number"
                    step="0.01"
                    min="0.3"
                    max="2.5"
                    value={multBInput}
                    onChange={(e) => setMultBInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>
              </div>

              {settingsError && (
                <p
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700"
                >
                  {settingsError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-cream-border">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
                >
                  <Save className="h-4 w-4" aria-hidden="true" />
                  <span>Save Changes</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetSettings}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-4 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Default</span>
                </button>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
