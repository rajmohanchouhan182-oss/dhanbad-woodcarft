import { ArrowRight, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard';
import { useStore } from '../context/StoreContext';
import { RouteId } from '../data/brand';
import {
  formatGradeDeltaLabel,
  getFinalPrice,
  WOOD_GRADES,
  WoodGradeId,
} from '../data/pricing';
import { CATEGORY_OVERVIEWS, Category, Product } from '../data/products';

interface ShopPageProps {
  selectedCategory: 'All' | Category;
  selectedGrade: 'all' | WoodGradeId;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: 'All' | Category) => void;
  onSelectGrade: (grade: 'all' | WoodGradeId) => void;
  onQuickView: (product: Product, initialGrade?: WoodGradeId) => void;
  onAddToCart: (product: Product, selectedGrade?: WoodGradeId) => void;
  onNavigate: (route: RouteId) => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'cft-desc';

export function ShopPage({
  selectedCategory,
  selectedGrade,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onSelectGrade,
  onQuickView,
  onAddToCart,
  onNavigate,
}: ShopPageProps) {
  const { products, settings } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((product) => {
      if (selectedCategory !== 'All' && product.category !== selectedCategory) {
        return false;
      }
      if (selectedGrade !== 'all' && product.defaultGrade !== selectedGrade) {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.woodType,
          product.defaultPolish,
          product.dimensions,
          product.description,
          product.karigarName,
          product.materialsUsed.hardware,
          `${product.cftUsed} cft`,
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort(
        (a, b) =>
          getFinalPrice(a.basePrice, a.defaultGrade) -
          getFinalPrice(b.basePrice, b.defaultGrade)
      );
    }
    if (sortBy === 'price-desc') {
      return [...list].sort(
        (a, b) =>
          getFinalPrice(b.basePrice, b.defaultGrade) -
          getFinalPrice(a.basePrice, a.defaultGrade)
      );
    }
    if (sortBy === 'cft-desc') {
      return [...list].sort((a, b) => b.cftUsed - a.cftUsed);
    }
    return list;
  }, [products, settings.gradeMultipliers, selectedCategory, selectedGrade, searchQuery, sortBy]);

  const groupedByCategory = useMemo(() => {
    return CATEGORY_OVERVIEWS.map((meta) => ({
      ...meta,
      items: filteredProducts.filter((p) => p.category === meta.category),
    })).filter((group) => group.items.length > 0);
  }, [filteredProducts]);

  const showCategorySections =
    selectedCategory === 'All' && searchQuery.trim() === '' && sortBy === 'featured';

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    selectedGrade !== 'all' ||
    searchQuery.trim() !== '' ||
    sortBy !== 'featured';

  const resetFilters = () => {
    onSelectCategory('All');
    onSelectGrade('all');
    onSearchChange('');
    setSortBy('featured');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-cream-border pb-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.12em] uppercase text-teak">
            Solid Wood Catalog · {products.length} Unique Designs Across 11 Categories
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-walnut">
            {selectedCategory === 'All' ? 'Shop by Furniture Category' : selectedCategory}
          </h1>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-walnut-muted">
            {selectedCategory === 'All'
              ? `Switch between Grade A+ Burma Teak (${formatGradeDeltaLabel(settings.gradeMultipliers['grade-a-plus'])}), Grade A Sheesham (${formatGradeDeltaLabel(settings.gradeMultipliers['grade-a'])}), or Grade B Hybrid (${formatGradeDeltaLabel(settings.gradeMultipliers['grade-b'])}) on any piece.`
              : CATEGORY_OVERVIEWS.find((c) => c.category === selectedCategory)?.subtitle}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 shrink-0">
          <a
            href="#materials"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('materials');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-walnut underline decoration-teak underline-offset-4 hover:text-teak whitespace-nowrap"
          >
            Compare Wood Grades & CFT
          </a>
          <a
            href="#custom"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('custom');
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teak hover:text-teak-hover whitespace-nowrap"
          >
            Custom Studio
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Wood Grade Filter + Sort Control (Clean Single Compact Bar — Top Header Handles Category & Search) */}
      <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-walnut-muted mr-1">Wood Grade:</span>
          <button
            type="button"
            onClick={() => onSelectGrade('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
              selectedGrade === 'all'
                ? 'bg-teak text-cream font-semibold'
                : 'bg-cream border border-cream-border text-walnut-soft hover:bg-cream-surface'
            }`}
          >
            All Grades
          </button>
          {WOOD_GRADES.map((g) => {
            const active = selectedGrade === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => onSelectGrade(g.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-teak text-cream font-semibold'
                    : 'bg-cream border border-cream-border text-walnut-soft hover:bg-cream-surface'
                }`}
              >
                {g.shortLabel}
              </button>
            );
          })}
        </div>

        <div className="w-full md:w-64 shrink-0">
          <label htmlFor="price-sort" className="sr-only">
            Sort products
          </label>
          <select
            id="price-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="w-full rounded-lg border border-cream-border bg-cream-surface/60 px-3.5 py-2 text-xs sm:text-sm text-walnut focus:border-teak focus:bg-cream focus:outline-none cursor-pointer"
          >
            <option value="featured">Sort: Category-Wise Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="cft-desc">Timber Volume (CFT): High to Low</option>
          </select>
        </div>
      </div>

      {/* Result Count Bar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-walnut-muted">
        <p className="tabular-nums">
          {showCategorySections ? (
            <>
              Showing all{' '}
              <span className="font-semibold text-walnut">{filteredProducts.length}</span> unique
              designs across{' '}
              <span className="font-semibold text-walnut">{groupedByCategory.length}</span>{' '}
              categories
            </>
          ) : (
            <>
              Showing <span className="font-semibold text-walnut">{filteredProducts.length}</span>{' '}
              matching pieces ({products.length} total catalog items)
            </>
          )}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 font-semibold text-teak hover:text-teak-hover cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        )}
      </div>

      {filteredProducts.length === 0 ? (
        <div className="mt-10 rounded-xl border border-cream-border bg-cream-surface/60 p-12 text-center">
          <h2 className="font-serif text-2xl font-semibold text-walnut">
            No matching furniture pieces found
          </h2>
          <p className="mt-2 mx-auto max-w-md text-sm text-walnut-muted">
            Try clearing your search or grade filter—every design can also be customized in Grade
            A+, Grade A, or Grade B inside Quick View.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg bg-walnut px-5 py-2.5 text-sm font-semibold text-cream hover:bg-walnut-soft transition-colors cursor-pointer"
            >
              Show All {products.length} Pieces
            </button>
            <a
              href="#custom"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('custom');
              }}
              className="rounded-lg bg-teak px-5 py-2.5 text-sm font-semibold text-cream hover:bg-teak-hover transition-colors"
            >
              Open Custom Studio
            </a>
          </div>
        </div>
      ) : showCategorySections ? (
        /* Distinct Category-Wise Sections showing all 5 unique real-photo designs per category */
        <div className="mt-10 space-y-14">
          {groupedByCategory.map((group) => (
            <section
              key={group.category}
              aria-labelledby={`cat-heading-${group.category}`}
              className="border-t border-cream-border pt-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-walnut-muted">
                    <span className="font-semibold text-teak tabular-nums">
                      {group.items.length} Unique Designs
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{group.subtitle}</span>
                  </div>
                  <h2
                    id={`cat-heading-${group.category}`}
                    className="mt-1 font-serif text-2xl sm:text-3xl font-bold text-walnut"
                  >
                    {group.category}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory(group.category);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-teak hover:text-teak-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                >
                  Focus {group.category} ({group.items.length})
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {group.items.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onQuickView={onQuickView}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        /* Focused Single-Category or Search/Sorted Grid */
        <div className="mt-8">
          {selectedCategory !== 'All' && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-cream-border pb-4">
              <p className="text-xs sm:text-sm text-walnut-muted">
                All <span className="font-semibold text-walnut">{filteredProducts.length}</span>{' '}
                unique solid-wood designs in{' '}
                <span className="font-semibold text-walnut">{selectedCategory}</span>
              </p>
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="text-xs font-semibold text-teak hover:text-teak-hover whitespace-nowrap cursor-pointer"
              >
                View All 11 Categories ({products.length})
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
