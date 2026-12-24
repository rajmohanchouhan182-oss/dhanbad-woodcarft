import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useCart } from '../context/CartContext';
import { useStore } from '../context/StoreContext';
import { BRAND, formatINR, RouteId } from '../data/brand';
import {
  calculateOrderTotals,
  CUSTOMER_STATUS_LABELS,
  CustomerStatus,
  MANUFACTURING_MODE_LABELS,
  ManufacturingMode,
} from '../data/pricing';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  onNavigate: (route: RouteId) => void;
}

export function CartDrawer({ onNavigate }: CartDrawerProps) {
  const {
    items,
    subtotal,
    isOpen,
    closeCart,
    updateQuantity,
    updateManufacturingMode,
    removeItem,
    clearCart,
  } = useCart();
  const { settings, products, addInquiry, buildStoreWhatsAppUrl } = useStore();

  const [customerStatus, setCustomerStatus] = useState<CustomerStatus>('first-time');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  // Single-source-of-truth pricing calculation for both UI and WhatsApp text
  const totals = useMemo(
    () => calculateOrderTotals(subtotal, customerStatus),
    [subtotal, customerStatus, settings.repeatDiscountMin, settings.repeatDiscountMax]
  );

  const orderSummaryText = useMemo(() => {
    const lines = [
      `*New Furniture Order — ${BRAND.name}*`,
      `--------------------------------`,
      ...items.map(
        (item, index) =>
          `${index + 1}. ${item.product.name}\n` +
          `   Size: ${item.sizeSummary}\n` +
          `   Grade: ${item.gradeLabel} | Polish: ${item.selectedFinish} | Est. ${item.estimatedCft.toFixed(1)} CFT\n` +
          `   Master Karigar: ${item.product.karigarName}\n` +
          `   Build Location: ${item.manufacturingLabel}\n` +
          (item.targetBudget
            ? `   Customer Target Budget: ${formatINR(item.targetBudget)}\n`
            : '') +
          `   Price: ${formatINR(item.unitPrice)} × ${item.quantity} = ${formatINR(item.lineTotal)}`
      ),
      `--------------------------------`,
      `*Customer Status:* ${CUSTOMER_STATUS_LABELS[customerStatus]}`,
      `*Items Subtotal:* ${formatINR(totals.subtotal)}`,
      `*Delivery & Transport:* ${formatINR(totals.baseDeliveryCharge)}`,
      ...(totals.deliveryDiscount > 0
        ? [
            `*Repeat Customer Discount (${totals.repeatDiscountPercent}% OFF Delivery):* -${formatINR(totals.deliveryDiscount)}`,
            `*Net Delivery Charge:* ${formatINR(totals.finalDeliveryCharge)}`,
          ]
        : []),
      `*On-Site Carpenter Assembly:* Complimentary (₹0)`,
      `*Final Payable Total:* ${formatINR(totals.grandTotal)}`,
      `--------------------------------`,
      `*Delivery Details:*`,
      `Name: ${customerName.trim() || 'Not provided'}`,
      `Phone: ${customerPhone.trim() || 'Not provided'}`,
      `Address: ${deliveryAddress.trim() || 'Not provided'}`,
      ...(orderNotes.trim() ? [`Notes: ${orderNotes.trim()}`] : []),
    ];
    return lines.join('\n');
  }, [items, customerStatus, totals, customerName, customerPhone, deliveryAddress, orderNotes]);

  const whatsappHref = useMemo(
    () => buildStoreWhatsAppUrl(orderSummaryText),
    [buildStoreWhatsAppUrl, orderSummaryText]
  );

  const isFormValid =
    customerName.trim().length >= 2 &&
    customerPhone.trim().replace(/\D/g, '').length >= 10 &&
    deliveryAddress.trim().length >= 8;

  const handleCheckoutValidation = () => {
    if (!customerName.trim() || customerName.trim().length < 2) {
      setValidationError('Please enter your full name for the workshop invoice.');
      return;
    }
    if (customerPhone.trim().replace(/\D/g, '').length < 10) {
      setValidationError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (deliveryAddress.trim().length < 8) {
      setValidationError('Please enter your delivery address in Dhanbad / Jharkhand.');
      return;
    }
    setValidationError(null);
  };

  const handleCopySummary = async () => {
    try {
      await navigator.clipboard.writeText(orderSummaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Cart"
    >
      <button
        type="button"
        aria-label="Close cart backdrop"
        onClick={closeCart}
        className="fixed inset-0 bg-walnut/50 backdrop-blur-[2px] cursor-default"
      />

      <div className="relative z-10 flex h-full w-full max-w-lg flex-col bg-cream border-l border-cream-border warm-shadow">
        <div className="flex items-center justify-between gap-4 border-b border-cream-border px-5 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-teak" aria-hidden="true" />
            <h2 className="font-serif text-xl font-semibold text-walnut">Your Workshop Cart</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close shopping cart"
            className="rounded-lg p-2 text-walnut-muted hover:bg-cream-surface hover:text-walnut transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cream-surface text-walnut-muted">
                <ShoppingBag className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-walnut">
                Your cart is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm text-walnut-muted leading-relaxed">
                Explore {products.length} handcrafted solid-wood designs across 11 categories with
                selectable Grade A+, Grade A, and Grade B pricing.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    onNavigate('shop');
                  }}
                  className="rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors cursor-pointer"
                >
                  Browse 11 Categories
                </button>
                <button
                  type="button"
                  onClick={() => {
                    closeCart();
                    onNavigate('materials');
                  }}
                  className="rounded-lg border border-walnut/30 px-5 py-2.5 text-sm font-semibold text-walnut hover:bg-cream-surface transition-colors cursor-pointer"
                >
                  Wood & Materials Guide
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Customer Status Selector (First-Time vs Repeat Customer Delivery Discount) */}
              <div className="rounded-xl border border-cream-border bg-cream-surface/75 p-4 space-y-2.5">
                <p className="text-xs font-semibold text-walnut">
                  Customer Status (Repeat Buyer Benefit):
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {(['first-time', 'repeat'] as CustomerStatus[]).map((status) => {
                    const active = customerStatus === status;
                    return (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setCustomerStatus(status)}
                        className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                          active
                            ? 'border-teak bg-cream text-walnut font-semibold warm-shadow'
                            : 'border-cream-border bg-cream/60 text-walnut-muted hover:border-walnut-subtle'
                        }`}
                      >
                        <p className="font-semibold text-walnut">
                          {status === 'first-time' ? 'First-Time Order' : 'Repeat Customer'}
                        </p>
                        <p className="mt-0.5 text-[11px] text-walnut-muted">
                          {status === 'first-time'
                            ? 'Standard padded transport'
                            : `${settings.repeatDiscountMin}%–${settings.repeatDiscountMax}% OFF on Delivery Charges`}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Cart Line Items */}
              <ul className="divide-y divide-cream-border">
                {items.map((item) => (
                  <li key={item.key} className="py-4 first:pt-0 space-y-3">
                    <div className="flex gap-3.5">
                      <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg border border-cream-border">
                        <ProductVisual
                          product={{ ...item.product, defaultPolish: item.selectedFinish }}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-sm font-semibold text-walnut leading-snug">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.product.name}`}
                            className="rounded p-1 text-walnut-subtle hover:bg-cream-surface hover:text-rust transition-colors cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <p className="mt-0.5 text-xs text-walnut-muted">
                          <span className="font-semibold text-teak">{item.gradeLabel}</span> ·{' '}
                          {item.selectedFinish} · {item.estimatedCft.toFixed(1)} CFT
                        </p>
                        <p className="mt-0.5 text-[11px] text-walnut-soft">
                          Size: <span className="font-medium text-walnut">{item.sizeSummary}</span>
                        </p>
                        <p className="mt-0.5 text-[11px] text-walnut-muted">
                          Karigar: {item.product.karigarName}
                          {item.targetBudget
                            ? ` · Target Budget: ${formatINR(item.targetBudget)}`
                            : ''}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-lg border border-cream-border bg-cream-surface/60">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label={`Decrease quantity of ${item.product.name}`}
                              className="p-1.5 text-walnut hover:bg-cream-deep rounded-l-lg transition-colors cursor-pointer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold tabular-nums text-walnut">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label={`Increase quantity of ${item.product.name}`}
                              className="p-1.5 text-walnut hover:bg-cream-deep rounded-r-lg transition-colors cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-semibold text-walnut tabular-nums">
                              {formatINR(item.lineTotal)}
                            </p>
                            {item.quantity > 1 && (
                              <p className="text-[11px] text-walnut-muted tabular-nums">
                                {formatINR(item.unitPrice)} each
                              </p>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Per-Item Manufacturing Preference Switcher */}
                    <div className="flex items-center gap-1.5 rounded-lg bg-cream-surface p-1 border border-cream-border text-[11px]">
                      {(['workshop', 'onsite'] as ManufacturingMode[]).map((mode) => {
                        const active = item.manufacturingMode === mode;
                        return (
                          <button
                            key={mode}
                            type="button"
                            onClick={() => updateManufacturingMode(item.key, mode)}
                            className={`flex-1 rounded-md px-2 py-1 font-medium transition-colors cursor-pointer ${
                              active
                                ? 'bg-walnut text-cream font-semibold'
                                : 'text-walnut-muted hover:text-walnut'
                            }`}
                          >
                            {MANUFACTURING_MODE_LABELS[mode]}
                          </button>
                        );
                      })}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Synchronized Pricing Breakdown */}
              <div className="rounded-xl bg-cream-surface p-4 border border-cream-border space-y-2 text-xs">
                <div className="flex items-center justify-between text-sm text-walnut-soft">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-walnut tabular-nums">
                    {formatINR(totals.subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-walnut-muted">
                  <span>3-Layer Packing & Padded Transport</span>
                  <span className="tabular-nums text-walnut-soft">
                    {formatINR(totals.baseDeliveryCharge)}
                  </span>
                </div>
                {totals.deliveryDiscount > 0 && (
                  <div className="flex items-center justify-between text-moss font-semibold">
                    <span>Repeat Customer ({totals.repeatDiscountPercent}% OFF Delivery)</span>
                    <span className="tabular-nums">-{formatINR(totals.deliveryDiscount)}</span>
                  </div>
                )}
                <div className="flex items-center justify-between text-walnut-muted">
                  <span>On-Site Master Carpenter Assembly</span>
                  <span className="font-semibold text-moss">Free (₹0)</span>
                </div>
                <div className="pt-2.5 border-t border-cream-border flex items-center justify-between">
                  <span className="text-sm font-semibold text-walnut">Final Payable Total</span>
                  <span className="font-serif text-lg font-bold text-walnut tabular-nums">
                    {formatINR(totals.grandTotal)}
                  </span>
                </div>
              </div>

              {/* Delivery Form for WhatsApp Checkout */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-base font-semibold text-walnut">
                    Delivery Details for WhatsApp Order
                  </h3>
                  <button
                    type="button"
                    onClick={clearCart}
                    className="text-xs text-walnut-muted underline underline-offset-2 hover:text-rust cursor-pointer"
                  >
                    Clear cart
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cart-name"
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="cart-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => {
                        setCustomerName(e.target.value);
                        setValidationError(null);
                      }}
                      placeholder="e.g., Rajeshwar Sinha"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle/70 focus:border-teak focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cart-phone"
                      className="block text-xs font-medium text-walnut-soft mb-1"
                    >
                      Mobile / WhatsApp *
                    </label>
                    <input
                      id="cart-phone"
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => {
                        setCustomerPhone(e.target.value);
                        setValidationError(null);
                      }}
                      placeholder="+91 98XXXXXXXX"
                      className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle/70 focus:border-teak focus:outline-none tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cart-address"
                    className="block text-xs font-medium text-walnut-soft mb-1"
                  >
                    Delivery Address (Dhanbad / Jharkhand) *
                  </label>
                  <textarea
                    id="cart-address"
                    rows={2}
                    value={deliveryAddress}
                    onChange={(e) => {
                      setDeliveryAddress(e.target.value);
                      setValidationError(null);
                    }}
                    placeholder="House/Flat No., Locality (Saraidhela, Hirapur, Bank More, Jharia, Bokaro), PIN"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle/70 focus:border-teak focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cart-notes"
                    className="block text-xs font-medium text-walnut-soft mb-1"
                  >
                    Floor Access or Timber Inspection Notes (Optional)
                  </label>
                  <input
                    id="cart-notes"
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="e.g., 2nd floor with lift, inspect raw timber before polish"
                    className="w-full rounded-lg border border-cream-border bg-cream px-3 py-2 text-sm text-walnut placeholder:text-walnut-subtle/70 focus:border-teak focus:outline-none"
                  />
                </div>

                {validationError && (
                  <p
                    role="alert"
                    className="rounded-lg bg-rust-bg px-3 py-2 text-xs font-medium text-rust border border-rust/25"
                  >
                    {validationError}
                  </p>
                )}

                {orderSubmitted && (
                  <div className="rounded-lg bg-moss-bg px-3.5 py-2.5 text-xs text-moss border border-moss/25">
                    Exact rupee summary prepared for WhatsApp ({settings.whatsappPhone}) and saved
                    for our Tetulmari workshop desk. We confirm build dates within 2 working hours.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-cream-border bg-cream-surface/70 px-5 py-4 space-y-2.5">
            {isFormValid ? (
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  setValidationError(null);
                  setOrderSubmitted(true);
                  addInquiry({
                    source: 'Cart WhatsApp',
                    customerName: customerName.trim(),
                    phone: customerPhone.trim(),
                    selectedFurniture: items
                      .map((i) => `${i.product.name} (${i.gradeLabel} × ${i.quantity})`)
                      .join(', '),
                    dimensions: items.map((i) => i.sizeSummary).join(' | '),
                    targetBudget: formatINR(totals.grandTotal),
                    notes: [
                      `Address: ${deliveryAddress.trim()}`,
                      ...(orderNotes.trim() ? [`Notes: ${orderNotes.trim()}`] : []),
                    ].join(' · '),
                  });
                }}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp · {formatINR(totals.grandTotal)}
              </a>
            ) : (
              <button
                type="button"
                onClick={handleCheckoutValidation}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-teak px-5 py-3 text-sm font-semibold text-cream transition-colors hover:bg-teak-hover cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Order on WhatsApp · {formatINR(totals.grandTotal)}
              </button>
            )}

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-cream-border bg-cream px-4 py-2 text-xs font-medium text-walnut-soft hover:bg-cream-deep/60 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-moss" aria-hidden="true" />
                  Exact Summary Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Itemized Summary
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
