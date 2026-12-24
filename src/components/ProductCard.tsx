import { Check, Plus, Ruler } from 'lucide-react';
import { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../data/brand';
import { formatGradeDeltaLabel, getFinalPrice, WOOD_GRADES, WoodGradeId } from '../data/pricing';
import { Product } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product, initialGrade?: WoodGradeId) => void;
  onAddToCart: (product: Product, selectedGrade?: WoodGradeId) => void;
}

export function ProductCard({ product, onQuickView, onAddToCart }: ProductCardProps) {
  const { settings } = useStore();
  const [selectedGrade, setSelectedGrade] = useState<WoodGradeId>(product.defaultGrade);
  const [justAdded, setJustAdded] = useState(false);

  // Single-source-of-truth pricing matching Quick View, Cart & WhatsApp
  const displayPrice = getFinalPrice(product.basePrice, selectedGrade);
  const gradeDelta = formatGradeDeltaLabel(settings.gradeMultipliers[selectedGrade]);

  const handleAdd = () => {
    onAddToCart(product, selectedGrade);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl bg-cream-surface/70 border border-cream-border transition-all duration-200 hover:-translate-y-0.5 hover:border-walnut-subtle/60 warm-shadow hover:warm-shadow-hover">
      <button
        type="button"
        onClick={() => onQuickView(product, selectedGrade)}
        className="relative block w-full h-60 overflow-hidden text-left cursor-pointer bg-cream-surface"
        aria-label={`Select size and view full specs for ${product.name}`}
      >
        <ProductVisual
          product={product}
          className="h-60 w-full"
          imgClassName="object-cover w-full h-60 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      </button>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-walnut-muted">
          <span className="tabular-nums font-medium text-walnut-soft">
            {product.cftUsed.toFixed(1)} CFT
          </span>
          <span aria-hidden="true">·</span>
          <span>{product.defaultPolish}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.karigarName}</span>
        </div>

        <button
          type="button"
          onClick={() => onQuickView(product, selectedGrade)}
          className="mt-1.5 text-left font-serif text-lg font-semibold leading-snug text-walnut transition-colors hover:text-teak cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mt-1 text-xs text-walnut-muted line-clamp-1">{product.dimensions}</p>

        {/* Direct Wood Grade Selector Right on the Card */}
        <div className="mt-3">
          <div
            role="group"
            aria-label={`Select wood grade for ${product.name}`}
            className="grid grid-cols-3 gap-1 rounded-lg bg-cream p-1 border border-cream-border"
          >
            {WOOD_GRADES.map((g) => {
              const active = selectedGrade === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setSelectedGrade(g.id)}
                  className={`rounded-md px-1.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-walnut text-cream'
                      : 'text-walnut-muted hover:text-walnut hover:bg-cream-surface/70'
                  }`}
                >
                  {g.code}
                </button>
              );
            })}
          </div>
        </div>

        {/* Synchronized Price & Two Immediate Action Buttons */}
        <div className="mt-auto pt-3.5 space-y-2.5">
          <div className="flex items-baseline justify-between gap-2 border-t border-cream-border/80 pt-3">
            <p className="text-lg font-bold text-walnut tabular-nums">
              {formatINR(displayPrice)}
            </p>
            <span className="text-[11px] text-walnut-muted truncate">
              {selectedGrade === 'grade-a-plus'
                ? `Burma Teak (${gradeDelta})`
                : selectedGrade === 'grade-b'
                  ? `Marine Ply (${gradeDelta})`
                  : `Seasoned Sheesham${gradeDelta !== 'Base Price' ? ` (${gradeDelta})` : ''}`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-1 rounded-lg px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                justAdded
                  ? 'bg-moss text-cream'
                  : 'border border-walnut/30 bg-cream text-walnut hover:bg-cream-deep/70'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Add to Cart
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onQuickView(product, selectedGrade)}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-teak px-2.5 py-2 text-xs font-semibold text-cream transition-colors hover:bg-teak-hover whitespace-nowrap cursor-pointer"
            >
              <Ruler className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Select Size & Buy
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
