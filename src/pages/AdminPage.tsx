import {
  ArrowLeft,
  Check,
  CheckCircle2,
  ClipboardList,
  Edit3,
  Eye,
  EyeOff,
  Image as ImageIcon,
  KeyRound,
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
  CustomerInquiry,
  InquiryStatus,
  sanitizeImageUrl,
  useStore,
} from '../context/StoreContext';
import {
  BRAND,
  buildWhatsAppUrl,
  formatINR,
  normalizeWhatsAppDigits,
  RouteId,
} from '../data/brand';
import { formatGradeDeltaLabel, WOOD_GRADES, WoodGradeId } from '../data/pricing';
import { Category, ORDERED_CATEGORIES, Product } from '../data/products';

interface AdminPageProps {
  onNavigate: (route: RouteId) => void;
}

type AdminTab = 'products' | 'inquiries' | 'settings';

const SESSION_AUTH_KEY = 'dwc_admin_unlocked_v1';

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

export function AdminPage({ onNavigate }: AdminPageProps) {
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

  const [isUnlocked, setIsUnlocked] = useState<boolean>(() => {
    try {
      return typeof window !== 'undefined' && window.sessionStorage.getItem(SESSION_AUTH_KEY) === '1';
    } catch {
      return false;
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<AdminTab>('products');
  const [bannerMessage, setBannerMessage] = useState<string | null>(null);

  // Products Tab State
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState<'All' | Category>('All');
  const [showAddForm, setShowAddForm] = useState(false);
  const [addForm, setAddForm] = useState<ProductFormState>(EMPTY_PRODUCT_FORM);
  const [addFormError, setAddFormError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<ProductFormState>(EMPTY_PRODUCT_FORM);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmResetProducts, setConfirmResetProducts] = useState(false);

  // Inquiries Tab State
  const [statusFilter, setStatusFilter] = useState<'All' | InquiryStatus>('All');
  const [confirmDeleteInquiryId, setConfirmDeleteInquiryId] = useState<string | null>(null);

  // Settings Tab State
  const [whatsappInput, setWhatsappInput] = useState(settings.whatsappPhone);
  const [addressInput, setAddressInput] = useState(settings.workshopAddress);
  const [discountMinInput, setDiscountMinInput] = useState(String(settings.repeatDiscountMin));
  const [discountMaxInput, setDiscountMaxInput] = useState(String(settings.repeatDiscountMax));
  const [multAPlusInput, setMultAPlusInput] = useState(
    String(settings.gradeMultipliers['grade-a-plus'])
  );
  const [multAInput, setMultAInput] = useState(String(settings.gradeMultipliers['grade-a']));
  const [multBInput, setMultBInput] = useState(String(settings.gradeMultipliers['grade-b']));
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [settingsError, setSettingsError] = useState<string | null>(null);

  const flashBanner = (msg: string) => {
    setBannerMessage(msg);
    window.setTimeout(() => {
      setBannerMessage((prev) => (prev === msg ? null : prev));
    }, 3400);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === settings.adminPin) {
      setIsUnlocked(true);
      setLoginError(null);
      setPinInput('');
      try {
        window.sessionStorage.setItem(SESSION_AUTH_KEY, '1');
      } catch {
        // Ignore sessionStorage restrictions
      }
    } else {
      setLoginError('Incorrect Admin PIN. Try again or use the default PIN shown below.');
    }
  };

  const handleLogout = () => {
    setIsUnlocked(false);
    setPinInput('');
    try {
      window.sessionStorage.removeItem(SESSION_AUTH_KEY);
    } catch {
      // Ignore
    }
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
    setAddForm({ ...EMPTY_PRODUCT_FORM, category: addForm.category });
    setShowAddForm(false);
    flashBanner(`Added "${addForm.name.trim()}" to the live storefront catalog.`);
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

  const handleSaveEdit = (id: string) => {
    const basePriceNum = Number(editForm.basePrice);
    const cftNum = Number(editForm.cftUsed);
    if (!editForm.name.trim() || !Number.isFinite(basePriceNum) || basePriceNum < 500) {
      return;
    }
    updateProduct(id, {
      name: editForm.name,
      category: editForm.category,
      imageUrl: editForm.imageUrl,
      basePrice: basePriceNum,
      woodType: editForm.woodType,
      karigarName: editForm.karigarName,
      cftUsed: Number.isFinite(cftNum) && cftNum > 0 ? cftNum : undefined,
      dimensions: editForm.dimensions,
      defaultGrade: editForm.defaultGrade,
    });
    setEditingId(null);
    flashBanner(`Saved changes to "${editForm.name.trim()}" — live across the store.`);
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const minD = Number(discountMinInput);
    const maxD = Number(discountMaxInput);
    const mAPlus = Number(multAPlusInput);
    const mA = Number(multAInput);
    const mB = Number(multBInput);

    if (whatsappInput.trim().replace(/\D/g, '').length < 10) {
      setSettingsError('Please enter a valid 10+ digit WhatsApp number.');
      return;
    }
    if (addressInput.trim().length < 6) {
      setSettingsError('Please enter the complete workshop address.');
      return;
    }
    if (!Number.isFinite(minD) || !Number.isFinite(maxD) || minD < 0 || maxD > 60 || maxD < minD) {
      setSettingsError('Repeat customer delivery discount must be between 0% and 60% (Max >= Min).');
      return;
    }
    if (
      !Number.isFinite(mAPlus) ||
      !Number.isFinite(mA) ||
      !Number.isFinite(mB) ||
      mAPlus <= 0 ||
      mA <= 0 ||
      mB <= 0
    ) {
      setSettingsError('Please enter valid positive numbers for all three Wood Grade multipliers.');
      return;
    }

    let nextPin: string | undefined;
    if (newPinInput.trim() || confirmPinInput.trim()) {
      if (newPinInput.trim().length < 4) {
        setSettingsError('New Admin PIN must be at least 4 characters.');
        return;
      }
      if (newPinInput.trim() !== confirmPinInput.trim()) {
        setSettingsError('New Admin PIN and Confirm PIN do not match.');
        return;
      }
      nextPin = newPinInput.trim();
    }

    setSettingsError(null);
    updateSettings({
      whatsappPhone: whatsappInput.trim(),
      workshopAddress: addressInput.trim(),
      repeatDiscountMin: Math.round(minD),
      repeatDiscountMax: Math.round(maxD),
      gradeMultipliers: {
        'grade-a-plus': Number(mAPlus.toFixed(2)),
        'grade-a': Number(mA.toFixed(2)),
        'grade-b': Number(mB.toFixed(2)),
      },
      ...(nextPin ? { adminPin: nextPin } : {}),
    });
    setNewPinInput('');
    setConfirmPinInput('');
    flashBanner(
      nextPin
        ? 'Store settings, pricing rules, and new Admin PIN saved.'
        : 'Store settings and live pricing multipliers saved.'
    );
  };

  const handleResetSettingsClick = () => {
    resetSettings();
    setWhatsappInput(BRAND.phoneDisplay);
    setAddressInput(BRAND.address);
    setDiscountMinInput('10');
    setDiscountMaxInput('25');
    setMultAPlusInput('1.2');
    setMultAInput('1');
    setMultBInput('0.85');
    setNewPinInput('');
    setConfirmPinInput('');
    setSettingsError(null);
    flashBanner('Store settings restored to Dhanbad Woodcraft defaults.');
  };

  const buildReplyUrl = (inq: CustomerInquiry): string => {
    const cleanPhone = inq.phone.replace(/\D/g, '');
    const replyMessage = [
      `Namaste ${inq.customerName},`,
      `Thank you for contacting ${BRAND.name} (${settings.workshopAddress}).`,
      `Regarding your inquiry (${inq.id}) for: ${inq.selectedFurniture}`,
      `Dimensions: ${inq.dimensions} | Budget: ${inq.targetBudget}`,
      `Our Tetulmari workshop desk would be happy to share timber photos and final CFT pricing with you.`,
    ].join('\n');

    if (cleanPhone.length >= 10) {
      return `https://wa.me/${normalizeWhatsAppDigits(cleanPhone)}?text=${encodeURIComponent(
        replyMessage
      )}`;
    }
    return buildWhatsAppUrl(replyMessage, settings.whatsappPhone);
  };

  // ---------------- LOGIN SCREEN ----------------
  if (!isUnlocked) {
    return (
      <div className="mx-auto max-w-md px-4 py-16 sm:py-24">
        <div className="rounded-xl border border-cream-border bg-cream-surface/75 p-7 sm:p-8 warm-shadow">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-walnut text-amber">
              <Lock className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teak">
                Owner Console
              </p>
              <h1 className="font-serif text-2xl font-bold text-walnut">
                {BRAND.name} Admin
              </h1>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-walnut-muted">
            Sign in to add or edit solid-wood furniture, update prices and photos, track customer
            inquiries, and adjust workshop pricing rules.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-pin-input"
                className="block text-xs font-semibold text-walnut mb-1.5"
              >
                Admin PIN / Password
              </label>
              <div className="relative">
                <input
                  id="admin-pin-input"
                  type={showPin ? 'text' : 'password'}
                  value={pinInput}
                  onChange={(e) => {
                    setPinInput(e.target.value);
                    setLoginError(null);
                  }}
                  placeholder="Enter admin PIN"
                  autoComplete="current-password"
                  className="w-full rounded-lg border border-cream-border bg-cream pl-3.5 pr-10 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPin((prev) => !prev)}
                  aria-label={showPin ? 'Hide PIN' : 'Show PIN'}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-walnut-muted hover:text-walnut cursor-pointer"
                >
                  {showPin ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <p
                role="alert"
                className="rounded-lg border border-rust/25 bg-rust-bg px-3.5 py-2 text-xs font-medium text-rust"
              >
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
            >
              Unlock Admin Panel
            </button>
          </form>

          <div className="mt-5 rounded-lg border border-cream-border bg-cream px-4 py-3 text-xs text-walnut-soft space-y-1">
            <p className="font-semibold text-walnut flex items-center gap-1.5">
              <KeyRound className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
              Demo Access Hint
            </p>
            <p>
              Default PIN: <span className="font-semibold text-teak tabular-nums">admin123</span>{' '}
              (can be changed anytime inside the Store Settings tab).
            </p>
          </div>

          <div className="mt-5 pt-4 border-t border-cream-border text-center">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-walnut-muted hover:text-teak transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Return to Storefront
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ---------------- AUTHENTICATED ADMIN DASHBOARD ----------------
  const previewBase = 30000;
  const previewAPlus = Math.round(previewBase * (Number(multAPlusInput) || 1.2));
  const previewA = Math.round(previewBase * (Number(multAInput) || 1.0));
  const previewB = Math.round(previewBase * (Number(multBInput) || 0.85));

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
      {/* Top Admin Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cream-border pb-6">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teak">
            Dhanbad Woodcraft · Live Owner Console
          </p>
          <h1 className="mt-1 font-serif text-3xl sm:text-4xl font-bold text-walnut">
            Workshop Admin Panel
          </h1>
          <p className="mt-1 text-sm text-walnut-muted">
            All catalog edits, prices, photos, and settings sync live with the storefront.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-3.5 py-2 text-xs font-semibold text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            View Storefront
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-lg bg-walnut px-3.5 py-2 text-xs font-semibold text-cream hover:bg-walnut-soft transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5 text-amber" aria-hidden="true" />
            Lock Admin
          </button>
        </div>
      </div>

      {/* Live Toast / Status Banner */}
      {bannerMessage && (
        <div
          role="status"
          className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-moss/30 bg-moss-bg px-4 py-3 text-xs sm:text-sm font-medium text-moss"
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            {bannerMessage}
          </span>
          <button
            type="button"
            onClick={() => setBannerMessage(null)}
            aria-label="Dismiss notification"
            className="rounded p-1 hover:bg-moss/10 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div
        role="tablist"
        aria-label="Admin sections"
        className="mt-6 flex flex-wrap items-center gap-2 border-b border-cream-border pb-4"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'products'}
          onClick={() => setActiveTab('products')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'products'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface text-walnut-soft border border-cream-border hover:bg-cream-deep/60'
          }`}
        >
          <Package className="h-4 w-4" aria-hidden="true" />
          <span>Manage Products</span>
          <span
            className={`tabular-nums text-xs ${
              activeTab === 'products' ? 'text-amber-soft' : 'text-walnut-muted'
            }`}
          >
            ({products.length})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'inquiries'}
          onClick={() => setActiveTab('inquiries')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'inquiries'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface text-walnut-soft border border-cream-border hover:bg-cream-deep/60'
          }`}
        >
          <ClipboardList className="h-4 w-4" aria-hidden="true" />
          <span>Customer Inquiries & Orders</span>
          <span
            className={`tabular-nums text-xs ${
              activeTab === 'inquiries' ? 'text-amber-soft' : 'text-teak'
            }`}
          >
            ({inquiries.length}
            {newInquiryCount > 0 ? ` · ${newInquiryCount} New` : ''})
          </span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'settings'}
          onClick={() => setActiveTab('settings')}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === 'settings'
              ? 'bg-walnut text-cream'
              : 'bg-cream-surface text-walnut-soft border border-cream-border hover:bg-cream-deep/60'
          }`}
        >
          <Settings className="h-4 w-4" aria-hidden="true" />
          <span>Store Settings</span>
        </button>
      </div>

      {/* ==================== TAB 1: MANAGE PRODUCTS ==================== */}
      {activeTab === 'products' && (
        <div className="mt-6 space-y-6">
          {/* Action Toolbar */}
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
                    Close Add Form
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Add New Product
                  </>
                )}
              </button>

              {confirmResetProducts ? (
                <div className="inline-flex items-center gap-2 rounded-lg border border-rust/40 bg-rust-bg px-3 py-2 text-xs">
                  <span className="font-semibold text-rust">Restore all 55 defaults?</span>
                  <button
                    type="button"
                    onClick={() => {
                      resetProducts();
                      setConfirmResetProducts(false);
                      setEditingId(null);
                      flashBanner('Restored the default 55 handcrafted solid-wood products.');
                    }}
                    className="rounded bg-rust px-2.5 py-1 font-semibold text-cream hover:opacity-90 cursor-pointer"
                  >
                    Yes, Reset
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmResetProducts(false)}
                    className="rounded border border-cream-border bg-cream px-2 py-1 font-medium text-walnut cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmResetProducts(true)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-xs font-semibold text-walnut-soft hover:bg-cream-surface transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Reset to Default 55 Products
                </button>
              )}
            </div>

            {/* Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-2.5 lg:w-[480px]">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-walnut-subtle"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Search product, wood, karigar..."
                  aria-label="Search admin products"
                  className="w-full rounded-lg border border-cream-border bg-cream-surface/60 pl-9 pr-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none"
                />
              </div>

              <select
                value={productCategoryFilter}
                onChange={(e) => setProductCategoryFilter(e.target.value as 'All' | Category)}
                aria-label="Filter products by category"
                className="rounded-lg border border-cream-border bg-cream-surface/60 px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none cursor-pointer"
              >
                <option value="All">All 11 Categories ({products.length})</option>
                {ORDERED_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat} ({products.filter((p) => p.category === cat).length})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Add New Product Form */}
          {showAddForm && (
            <form
              onSubmit={handleCreateProduct}
              className="rounded-xl border border-teak/40 bg-cream-surface/75 p-5 sm:p-6 space-y-5 warm-shadow"
            >
              <div className="flex items-center justify-between gap-2 border-b border-cream-border pb-3">
                <div>
                  <h2 className="font-serif text-xl font-bold text-walnut">
                    Add New Solid-Wood Product
                  </h2>
                  <p className="text-xs text-walnut-muted">
                    Instantly appears on the Home Page, Category Strip, Search, and Product Detail
                    Modal.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="add-name"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Product Name *
                    </label>
                    <input
                      id="add-name"
                      type="text"
                      required
                      value={addForm.name}
                      onChange={(e) => setAddForm({ ...addForm, name: e.target.value })}
                      placeholder="e.g., Tetulmari Royal Teak King Bed"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-category"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Category (All 11) *
                    </label>
                    <select
                      id="add-category"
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
                    <label
                      htmlFor="add-price"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Base Price (₹ — Grade A) *
                    </label>
                    <input
                      id="add-price"
                      type="number"
                      min={500}
                      step={100}
                      required
                      value={addForm.basePrice}
                      onChange={(e) => setAddForm({ ...addForm, basePrice: e.target.value })}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-wood"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Wood Type *
                    </label>
                    <input
                      id="add-wood"
                      type="text"
                      required
                      value={addForm.woodType}
                      onChange={(e) => setAddForm({ ...addForm, woodType: e.target.value })}
                      placeholder="e.g., Burma Teak / Seasoned Sheesham"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="add-karigar"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Master Karigar Name *
                    </label>
                    <input
                      id="add-karigar"
                      type="text"
                      required
                      value={addForm.karigarName}
                      onChange={(e) => setAddForm({ ...addForm, karigarName: e.target.value })}
                      placeholder="e.g., Ustad Rameshwar Mistri"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="add-cft"
                        className="block text-xs font-semibold text-walnut mb-1"
                      >
                        CFT Volume *
                      </label>
                      <input
                        id="add-cft"
                        type="number"
                        min={0.5}
                        step={0.5}
                        required
                        value={addForm.cftUsed}
                        onChange={(e) => setAddForm({ ...addForm, cftUsed: e.target.value })}
                        className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="add-grade"
                        className="block text-xs font-semibold text-walnut mb-1"
                      >
                        Default Grade
                      </label>
                      <select
                        id="add-grade"
                        value={addForm.defaultGrade}
                        onChange={(e) =>
                          setAddForm({ ...addForm, defaultGrade: e.target.value as WoodGradeId })
                        }
                        className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                      >
                        {WOOD_GRADES.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.code}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="add-dims"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Default Dimensions (L × W × H in ft) *
                    </label>
                    <input
                      id="add-dims"
                      type="text"
                      required
                      value={addForm.dimensions}
                      onChange={(e) => setAddForm({ ...addForm, dimensions: e.target.value })}
                      placeholder="e.g., 6.5 × 5.0 × 3.6 ft (L×W×H)"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="add-img"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Image URL (Paste HTTPS photo link or local `/src/assets/...` path) *
                    </label>
                    <input
                      id="add-img"
                      type="text"
                      required
                      value={addForm.imageUrl}
                      onChange={(e) => setAddForm({ ...addForm, imageUrl: e.target.value })}
                      placeholder="https://... or /src/assets/images/..."
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut focus:border-teak focus:outline-none"
                    />
                  </div>
                </div>

                {/* Live Image Preview */}
                <div className="lg:col-span-4 flex flex-col">
                  <p className="text-xs font-semibold text-walnut mb-1.5 flex items-center gap-1.5">
                    <ImageIcon className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                    Live Photo Preview
                  </p>
                  <div className="flex-1 min-h-[200px] overflow-hidden rounded-xl border border-cream-border bg-cream">
                    <img
                      src={sanitizeImageUrl(
                        addForm.imageUrl,
                        '/src/assets/images/product_king_bed_1797179752878.jpg'
                      )}
                      alt={addForm.name || 'New product preview'}
                      referrerPolicy="no-referrer"
                      className="h-52 w-full object-cover"
                    />
                    <div className="p-3 border-t border-cream-border bg-cream text-xs space-y-0.5">
                      <p className="font-serif font-semibold text-walnut truncate">
                        {addForm.name.trim() || 'Untitled Solid-Wood Piece'}
                      </p>
                      <p className="text-teak font-bold tabular-nums">
                        {formatINR(Number(addForm.basePrice) || 0)}{' '}
                        <span className="font-normal text-walnut-muted">
                          · {addForm.cftUsed || '0'} CFT · {addForm.category}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {addFormError && (
                <p
                  role="alert"
                  className="rounded-lg border border-rust/25 bg-rust-bg px-3.5 py-2 text-xs font-medium text-rust"
                >
                  {addFormError}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-cream-border">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-walnut px-5 py-2.5 text-sm font-semibold text-cream hover:bg-walnut-soft transition-colors cursor-pointer"
                >
                  <Plus className="h-4 w-4 text-amber" aria-hidden="true" />
                  Save & Publish to Storefront
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="rounded-lg border border-cream-border bg-cream px-4 py-2.5 text-xs font-semibold text-walnut-muted hover:text-walnut cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {/* Product List */}
          <div className="text-xs text-walnut-muted tabular-nums">
            Showing <span className="font-semibold text-walnut">{filteredProducts.length}</span> of{' '}
            <span className="font-semibold text-walnut">{products.length}</span> products in live
            catalog
          </div>

          <div className="space-y-3">
            {filteredProducts.map((product) => {
              const isEditing = editingId === product.id;
              const isConfirmingDelete = confirmDeleteId === product.id;

              return (
                <div
                  key={product.id}
                  className="rounded-xl border border-cream-border bg-cream-surface/55 p-4 transition-colors hover:border-walnut-subtle/60"
                >
                  {isEditing ? (
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2 border-b border-cream-border pb-2.5">
                        <p className="font-serif text-base font-bold text-walnut">
                          Editing: {product.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="rounded p-1 text-walnut-muted hover:text-walnut cursor-pointer"
                          aria-label="Cancel edit"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                        <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Product Name
                            </label>
                            <input
                              type="text"
                              value={editForm.name}
                              onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Category
                            </label>
                            <select
                              value={editForm.category}
                              onChange={(e) =>
                                setEditForm({ ...editForm, category: e.target.value as Category })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-2.5 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none cursor-pointer"
                            >
                              {ORDERED_CATEGORIES.map((cat) => (
                                <option key={cat} value={cat}>
                                  {cat}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Base Price (₹)
                            </label>
                            <input
                              type="number"
                              min={500}
                              step={100}
                              value={editForm.basePrice}
                              onChange={(e) =>
                                setEditForm({ ...editForm, basePrice: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Master Karigar Name
                            </label>
                            <input
                              type="text"
                              value={editForm.karigarName}
                              onChange={(e) =>
                                setEditForm({ ...editForm, karigarName: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              CFT Volume
                            </label>
                            <input
                              type="number"
                              min={0.5}
                              step={0.5}
                              value={editForm.cftUsed}
                              onChange={(e) =>
                                setEditForm({ ...editForm, cftUsed: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Wood Type
                            </label>
                            <input
                              type="text"
                              value={editForm.woodType}
                              onChange={(e) =>
                                setEditForm({ ...editForm, woodType: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Dimensions (L × W × H)
                            </label>
                            <input
                              type="text"
                              value={editForm.dimensions}
                              onChange={(e) =>
                                setEditForm({ ...editForm, dimensions: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label className="block text-[11px] font-semibold text-walnut mb-1">
                              Photo URL
                            </label>
                            <input
                              type="text"
                              value={editForm.imageUrl}
                              onChange={(e) =>
                                setEditForm({ ...editForm, imageUrl: e.target.value })
                              }
                              className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:outline-none"
                            />
                          </div>
                        </div>

                        <div className="lg:col-span-3 flex flex-col justify-between gap-3">
                          <div className="overflow-hidden rounded-lg border border-cream-border bg-cream">
                            <img
                              src={sanitizeImageUrl(editForm.imageUrl, product.fallbackImageUrl)}
                              alt={editForm.name}
                              referrerPolicy="no-referrer"
                              className="h-32 w-full object-cover"
                            />
                          </div>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleSaveEdit(product.id)}
                              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-teak px-3 py-2 text-xs font-semibold text-cream hover:bg-teak-hover cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" aria-hidden="true" />
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              className="rounded-lg border border-cream-border bg-cream px-3 py-2 text-xs font-medium text-walnut cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-start gap-3.5 min-w-0">
                        <img
                          src={product.imageUrl}
                          alt={product.name}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            const img = e.currentTarget;
                            if (img.dataset.fallback !== '1') {
                              img.dataset.fallback = '1';
                              img.src = product.fallbackImageUrl;
                            }
                          }}
                          className="h-16 w-20 shrink-0 rounded-lg object-cover border border-cream-border bg-cream"
                        />
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2 text-[11px]">
                            <span className="font-semibold text-teak">{product.category}</span>
                            <span className="text-walnut-subtle">·</span>
                            <span className="text-walnut-muted tabular-nums">
                              {product.cftUsed.toFixed(1)} CFT
                            </span>
                            <span className="text-walnut-subtle">·</span>
                            <span className="text-walnut-muted">{product.karigarName}</span>
                          </div>
                          <h3 className="mt-0.5 font-serif text-base font-bold text-walnut truncate">
                            {product.name}
                          </h3>
                          <p className="text-xs text-walnut-muted truncate">
                            {product.woodType} · {product.dimensions}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-3 shrink-0">
                        <div className="text-left sm:text-right">
                          <p className="text-base font-bold text-walnut tabular-nums">
                            {formatINR(product.basePrice)}
                          </p>
                          <p className="text-[11px] text-walnut-muted tabular-nums">
                            A+: {formatINR(Math.round(product.basePrice * settings.gradeMultipliers['grade-a-plus']))}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => startEditProduct(product)}
                            className="inline-flex items-center gap-1 rounded-lg border border-walnut/25 bg-cream px-3 py-1.5 text-xs font-semibold text-walnut hover:bg-cream-deep/60 transition-colors cursor-pointer"
                          >
                            <Edit3 className="h-3.5 w-3.5 text-teak" aria-hidden="true" />
                            Edit
                          </button>

                          {isConfirmingDelete ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => {
                                  deleteProduct(product.id);
                                  setConfirmDeleteId(null);
                                  flashBanner(`Deleted "${product.name}" from catalog.`);
                                }}
                                className="rounded-lg bg-rust px-2.5 py-1.5 text-xs font-semibold text-cream hover:opacity-90 cursor-pointer"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="rounded-lg border border-cream-border bg-cream px-2 py-1.5 text-xs text-walnut cursor-pointer"
                              >
                                No
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(product.id)}
                              className="inline-flex items-center gap-1 rounded-lg border border-rust/25 bg-rust-bg px-3 py-1.5 text-xs font-semibold text-rust hover:bg-rust hover:text-cream transition-colors cursor-pointer"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ==================== TAB 2: CUSTOMER INQUIRIES & ORDERS ==================== */}
      {activeTab === 'inquiries' && (
        <div className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {(['All', ...INQUIRY_STATUSES] as const).map((st) => {
                const active = statusFilter === st;
                const count =
                  st === 'All'
                    ? inquiries.length
                    : inquiries.filter((i) => i.status === st).length;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'bg-teak text-cream'
                        : 'border border-cream-border bg-cream text-walnut-soft hover:bg-cream-surface'
                    }`}
                  >
                    {st} ({count})
                  </button>
                );
              })}
            </div>
            <p className="text-xs text-walnut-muted">
              Auto-logged whenever customers submit Book / Contact, Custom Studio, or WhatsApp
              bookings.
            </p>
          </div>

          {filteredInquiries.length === 0 ? (
            <div className="rounded-xl border border-cream-border bg-cream-surface/55 p-10 text-center">
              <ClipboardList
                className="mx-auto h-8 w-8 text-walnut-subtle"
                aria-hidden="true"
              />
              <h2 className="mt-3 font-serif text-xl font-semibold text-walnut">
                No customer inquiries yet
              </h2>
              <p className="mt-1.5 mx-auto max-w-md text-xs sm:text-sm text-walnut-muted leading-relaxed">
                When a customer submits the Book / Contact form, clicks “Book on WhatsApp” inside
                any product modal, or checks out from the Cart Drawer, the full summary is saved
                here automatically.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredInquiries.map((inq) => {
                const isConfirmDelete = confirmDeleteInquiryId === inq.id;
                return (
                  <div
                    key={inq.id}
                    className="rounded-xl border border-cream-border bg-cream-surface/60 p-5 space-y-4"
                  >
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-3 border-b border-cream-border/80 pb-3.5">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-semibold text-teak tabular-nums">{inq.id}</span>
                          <span className="text-walnut-subtle">·</span>
                          <span className="font-medium text-walnut-soft">{inq.source}</span>
                          <span className="text-walnut-subtle">·</span>
                          <span className="text-walnut-muted tabular-nums">
                            {formatDateTime(inq.createdAt)}
                          </span>
                        </div>
                        <h3 className="mt-1 font-serif text-lg font-bold text-walnut">
                          {inq.customerName}{' '}
                          <span className="font-sans text-sm font-semibold text-walnut-soft tabular-nums ml-1.5">
                            ({inq.phone})
                          </span>
                        </h3>
                      </div>

                      {/* Status Toggle Buttons */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {INQUIRY_STATUSES.map((st) => {
                          const active = inq.status === st;
                          const activeStyle =
                            st === 'Completed'
                              ? 'bg-moss text-cream border-moss'
                              : st === 'In Progress'
                                ? 'bg-walnut text-cream border-walnut'
                                : 'bg-teak text-cream border-teak';
                          return (
                            <button
                              key={st}
                              type="button"
                              onClick={() => {
                                updateInquiryStatus(inq.id, st);
                                flashBanner(`Marked ${inq.id} as ${st}.`);
                              }}
                              className={`rounded-lg border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer ${
                                active
                                  ? activeStyle
                                  : 'border-cream-border bg-cream text-walnut-muted hover:text-walnut'
                              }`}
                            >
                              {st}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                      <div className="rounded-lg border border-cream-border bg-cream p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-walnut-muted">
                          Selected Furniture
                        </p>
                        <p className="mt-1 font-semibold text-walnut leading-snug">
                          {inq.selectedFurniture}
                        </p>
                      </div>

                      <div className="rounded-lg border border-cream-border bg-cream p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-walnut-muted">
                          Dimensions
                        </p>
                        <p className="mt-1 font-medium text-walnut leading-snug tabular-nums">
                          {inq.dimensions}
                        </p>
                      </div>

                      <div className="rounded-lg border border-cream-border bg-cream p-3">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-walnut-muted">
                          Target Budget / Total
                        </p>
                        <p className="mt-1 font-bold text-teak leading-snug tabular-nums">
                          {inq.targetBudget}
                        </p>
                      </div>
                    </div>

                    {inq.notes && (
                      <p className="rounded-lg bg-cream px-3.5 py-2.5 text-xs text-walnut-soft border border-cream-border/80 leading-relaxed">
                        <span className="font-semibold text-walnut">Notes: </span>
                        {inq.notes}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <a
                        href={buildReplyUrl(inq)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-teak px-4 py-2 text-xs font-semibold text-cream hover:bg-teak-hover transition-colors"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        Reply on WhatsApp
                      </a>

                      {isConfirmDelete ? (
                        <div className="inline-flex items-center gap-1.5 text-xs">
                          <span className="text-rust font-medium">Remove inquiry?</span>
                          <button
                            type="button"
                            onClick={() => {
                              deleteInquiry(inq.id);
                              setConfirmDeleteInquiryId(null);
                            }}
                            className="rounded bg-rust px-2.5 py-1 font-semibold text-cream cursor-pointer"
                          >
                            Yes
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteInquiryId(null)}
                            className="rounded border border-cream-border bg-cream px-2 py-1 text-walnut cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteInquiryId(inq.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-walnut-muted hover:text-rust transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Delete
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ==================== TAB 3: STORE SETTINGS & PRICING RULES ==================== */}
      {activeTab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6">
            {/* Contact & Workshop Identity */}
            <div className="rounded-xl border border-cream-border bg-cream-surface/60 p-6 space-y-4">
              <h2 className="font-serif text-xl font-bold text-walnut">
                Workshop Contact & Delivery Rules
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="set-whatsapp"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    WhatsApp & Phone Number *
                  </label>
                  <input
                    id="set-whatsapp"
                    type="text"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    placeholder="+91-9576885600"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="set-disc-min"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Repeat Disc. Min (%)
                    </label>
                    <input
                      id="set-disc-min"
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
                      htmlFor="set-disc-max"
                      className="block text-xs font-semibold text-walnut mb-1"
                    >
                      Repeat Disc. Max (%)
                    </label>
                    <input
                      id="set-disc-max"
                      type="number"
                      min={0}
                      max={60}
                      value={discountMaxInput}
                      onChange={(e) => setDiscountMaxInput(e.target.value)}
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="set-address"
                  className="block text-xs font-semibold text-walnut mb-1"
                >
                  Workshop Address *
                </label>
                <input
                  id="set-address"
                  type="text"
                  value={addressInput}
                  onChange={(e) => setAddressInput(e.target.value)}
                  className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                />
              </div>
            </div>

            {/* Wood Grade Pricing Multipliers */}
            <div className="rounded-xl border border-cream-border bg-cream-surface/60 p-6 space-y-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-walnut">
                  Wood Grade Pricing Multipliers
                </h2>
                <p className="mt-1 text-xs text-walnut-muted">
                  Adjusting these immediately updates all live ₹ prices on every product card,
                  modal, and cart calculation.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="set-mult-aplus"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade A+ (Burma Teak)
                  </label>
                  <input
                    id="set-mult-aplus"
                    type="number"
                    step="0.05"
                    min="0.5"
                    max="3.0"
                    value={multAPlusInput}
                    onChange={(e) => setMultAPlusInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-teak font-medium tabular-nums">
                    {formatGradeDeltaLabel(Number(multAPlusInput) || 1.2)} (Default: 1.20)
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="set-mult-a"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade A (Sheesham)
                  </label>
                  <input
                    id="set-mult-a"
                    type="number"
                    step="0.05"
                    min="0.5"
                    max="3.0"
                    value={multAInput}
                    onChange={(e) => setMultAInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-walnut-muted font-medium tabular-nums">
                    {formatGradeDeltaLabel(Number(multAInput) || 1.0)} (Default: 1.00)
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="set-mult-b"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Grade B (Marine Ply Hybrid)
                  </label>
                  <input
                    id="set-mult-b"
                    type="number"
                    step="0.05"
                    min="0.3"
                    max="2.5"
                    value={multBInput}
                    onChange={(e) => setMultBInput(e.target.value)}
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2.5 text-sm text-walnut tabular-nums focus:border-teak focus:outline-none"
                  />
                  <p className="mt-1 text-[11px] text-moss font-medium tabular-nums">
                    {formatGradeDeltaLabel(Number(multBInput) || 0.85)} (Default: 0.85)
                  </p>
                </div>
              </div>
            </div>

            {/* Admin PIN Security */}
            <div className="rounded-xl border border-cream-border bg-cream-surface/60 p-6 space-y-4">
              <div>
                <h2 className="font-serif text-xl font-bold text-walnut">
                  Change Admin PIN / Password
                </h2>
                <p className="mt-1 text-xs text-walnut-muted">
                  Leave blank to keep your current PIN. Minimum 4 characters.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="set-new-pin"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    New Admin PIN
                  </label>
                  <input
                    id="set-new-pin"
                    type="password"
                    value={newPinInput}
                    onChange={(e) => setNewPinInput(e.target.value)}
                    placeholder="Enter new PIN (min 4 chars)"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="set-confirm-pin"
                    className="block text-xs font-semibold text-walnut mb-1"
                  >
                    Confirm New PIN
                  </label>
                  <input
                    id="set-confirm-pin"
                    type="password"
                    value={confirmPinInput}
                    onChange={(e) => setConfirmPinInput(e.target.value)}
                    placeholder="Re-enter new PIN"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3.5 py-2.5 text-sm text-walnut focus:border-teak focus:outline-none"
                  />
                </div>
              </div>
            </div>

            {settingsError && (
              <p
                role="alert"
                className="rounded-lg border border-rust/25 bg-rust-bg px-4 py-2.5 text-xs font-medium text-rust"
              >
                {settingsError}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-teak px-6 py-3 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
              >
                <Save className="h-4 w-4" aria-hidden="true" />
                Save Store Settings
              </button>
              <button
                type="button"
                onClick={handleResetSettingsClick}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream-border bg-cream px-4 py-3 text-xs font-semibold text-walnut-soft hover:bg-cream-surface transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Default Settings
              </button>
            </div>
          </div>

          {/* Right Column: Live Pricing Preview Card */}
          <aside className="lg:col-span-4 space-y-4">
            <div className="rounded-xl border border-cream-border bg-cream p-5 warm-shadow space-y-4">
              <h3 className="font-serif text-lg font-bold text-walnut">
                Live Pricing Rule Preview
              </h3>
              <p className="text-xs text-walnut-muted">
                Example calculation on a ₹30,000 Base Solid-Wood Item:
              </p>

              <dl className="space-y-2.5 text-xs border-t border-cream-border pt-3">
                <div className="flex justify-between gap-2">
                  <dt className="text-walnut-muted">Grade A+ (Burma Teak)</dt>
                  <dd className="font-bold text-walnut tabular-nums">{formatINR(previewAPlus)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-walnut-muted">Grade A (Sheesham)</dt>
                  <dd className="font-bold text-walnut tabular-nums">{formatINR(previewA)}</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-walnut-muted">Grade B (Marine Ply)</dt>
                  <dd className="font-bold text-walnut tabular-nums">{formatINR(previewB)}</dd>
                </div>
                <div className="flex justify-between gap-2 pt-2 border-t border-cream-border">
                  <dt className="text-walnut-muted">Repeat Delivery Discount</dt>
                  <dd className="font-semibold text-moss tabular-nums">
                    {discountMinInput}% – {discountMaxInput}% OFF
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-walnut-muted">Active WhatsApp</dt>
                  <dd className="font-semibold text-teak tabular-nums">{whatsappInput}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </form>
      )}
    </div>
  );
}
