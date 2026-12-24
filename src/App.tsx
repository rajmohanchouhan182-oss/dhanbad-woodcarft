import { CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header, TopNavTarget } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { AddToCartOptions, CartProvider, useCart } from './context/CartContext';
import { StoreProvider } from './context/StoreContext';
import { parseHashRoute, RouteId } from './data/brand';
import { WoodGradeId } from './data/pricing';
import { Category, getCategorySectionId, Product } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { AdminPage } from './pages/AdminPage';
import { ContactPage } from './pages/ContactPage';
import { CustomStudioPage } from './pages/CustomStudioPage';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ShopPage } from './pages/ShopPage';

function mapProductToCustomType(product: Product): string {
  switch (product.category) {
    case 'Beds':
      return 'King / Queen Solid Wood Bed';
    case 'Pooja Mandirs':
      return 'Carved Pooja Mandir / Wall Temple';
    case 'Dining Tables':
      return '6-Seater / 4-Seater Dining Table Set';
    case 'Sofa Sets':
      return 'Living Room Sofa Set / L-Shape / Diwan';
    case 'Study Tables':
      return 'Executive / Student Study Table';
    case 'Wardrobes':
      return '3-Door / 4-Door Wardrobe (Almirah)';
    case 'Bookshelves':
      return 'Bookshelf / Library Wall Unit';
    case 'Modular Kitchen & Storage':
      return 'Modular Kitchen & Storage Cabinetry';
    case 'Bedroom Essentials':
      return 'Bedroom Dresser / Chest / Mirror';
    case 'Living & Home Utility':
      return 'TV Console / Shoe Rack / Utility';
    case 'Doors, Windows & Curtain Fittings':
      return 'Main Door / Window / Curtain Fittings';
    default:
      return 'Other Bespoke Furniture';
  }
}

function StorefrontShell() {
  const { totalCount, openCart, addToCart, lastAddedMessage } = useCart();

  const [currentRoute, setCurrentRoute] = useState<RouteId>(() =>
    parseHashRoute(window.location.hash)
  );
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [selectedGrade, setSelectedGrade] = useState<'all' | WoodGradeId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTopCategory, setActiveTopCategory] = useState<'All' | Category>('All');
  const [pendingScrollSectionId, setPendingScrollSectionId] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [quickViewGrade, setQuickViewGrade] = useState<WoodGradeId | undefined>(undefined);
  const [customPrefill, setCustomPrefill] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (!window.location.hash) {
      window.history.replaceState(null, '', '#home');
    }

    const handleHashChange = () => {
      const next = parseHashRoute(window.location.hash);
      setCurrentRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll smoothly to any target section anchor after route transition completes
  useEffect(() => {
    if (!pendingScrollSectionId) return;

    const frameId = window.requestAnimationFrame(() => {
      const target = document.getElementById(pendingScrollSectionId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      setPendingScrollSectionId(null);
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [currentRoute, pendingScrollSectionId]);

  const navigate = useCallback(
    (route: RouteId, category?: 'All' | Category, grade?: 'all' | WoodGradeId) => {
      if (category !== undefined) {
        setSelectedCategory(category);
        setActiveTopCategory(category);
      } else if (route !== 'shop') {
        setActiveTopCategory('All');
      }
      if (grade !== undefined) {
        setSelectedGrade(grade);
      }
      setPendingScrollSectionId(null);
      setCurrentRoute(route);
      const targetHash = `#${route}`;
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  // Direct Click-to-Section Jump from the Deep Walnut Top Category Navigation Strip
  const handleSelectTopCategory = useCallback(
    (category: 'All' | Category) => {
      setActiveTopCategory(category);

      if (category === 'All') {
        setSelectedCategory('All');
        setPendingScrollSectionId(null);
        setCurrentRoute('shop');
        if (window.location.hash !== '#shop') {
          window.location.hash = '#shop';
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (currentRoute === 'shop') {
        setSelectedCategory(category);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const sectionId = getCategorySectionId(category);

      if (currentRoute === 'home') {
        const sectionEl = document.getElementById(sectionId);
        if (sectionEl) {
          sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }

      setPendingScrollSectionId(sectionId);
      setCurrentRoute('home');
      if (window.location.hash !== '#home') {
        window.history.pushState(null, '', '#home');
      }
    },
    [currentRoute]
  );

  // Sleek Top Header Navigation (HOME, ABOUT US, CATALOG, CONTACT US, BOOK NOW)
  const handleTopNavSelect = useCallback(
    (target: TopNavTarget) => {
      if (target === 'home') {
        setActiveTopCategory('All');
        setPendingScrollSectionId(null);
        if (currentRoute === 'home') {
          const hero = document.getElementById('home-top');
          if (hero) {
            hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
          return;
        }
        navigate('home');
        return;
      }

      if (target === 'catalog') {
        if (currentRoute === 'shop') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        if (currentRoute === 'home') {
          const catalogEl = document.getElementById('catalog-section');
          if (catalogEl) {
            catalogEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return;
          }
        }
        setActiveTopCategory('All');
        setPendingScrollSectionId('catalog-section');
        setCurrentRoute('home');
        if (window.location.hash !== '#home') {
          window.history.pushState(null, '', '#home');
        }
        return;
      }

      if (target === 'about') {
        setActiveTopCategory('All');
        if (currentRoute === 'about') {
          document
            .getElementById('about-section')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        setPendingScrollSectionId('about-section');
        setCurrentRoute('about');
        if (window.location.hash !== '#about') {
          window.location.hash = '#about';
        }
        return;
      }

      // target === 'contact' (also used by BOOK NOW)
      setActiveTopCategory('All');
      if (currentRoute === 'contact') {
        document
          .getElementById('contact-section')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
      setPendingScrollSectionId('contact-section');
      setCurrentRoute('contact');
      if (window.location.hash !== '#contact') {
        window.location.hash = '#contact';
      }
    },
    [currentRoute, navigate]
  );

  const handleSearchSubmit = useCallback((query: string) => {
    setSearchQuery(query);
    setSelectedCategory('All');
    setActiveTopCategory('All');
    setPendingScrollSectionId(null);
    setCurrentRoute('shop');
    if (window.location.hash !== '#shop') {
      window.location.hash = '#shop';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenQuickView = useCallback((product: Product, initialGrade?: WoodGradeId) => {
    setQuickViewProduct(product);
    setQuickViewGrade(initialGrade ?? product.defaultGrade);
  }, []);

  const handleCustomizeFromProduct = useCallback(
    (product: Product) => {
      setQuickViewProduct(null);
      setQuickViewGrade(undefined);
      setCustomPrefill(mapProductToCustomType(product));
      navigate('custom');
    },
    [navigate]
  );

  const handleQuickAdd = useCallback(
    (product: Product, selectedGradeOverride?: WoodGradeId) => {
      addToCart(product, {
        grade: selectedGradeOverride ?? product.defaultGrade,
        finish: product.defaultPolish,
        quantity: 1,
        manufacturingMode: 'workshop',
      });
    },
    [addToCart]
  );

  const handleModalAdd = useCallback(
    (product: Product, options: AddToCartOptions) => {
      addToCart(product, options);
    },
    [addToCart]
  );

  return (
    <div className="flex min-h-screen flex-col bg-cream text-walnut">
      <Header
        currentRoute={currentRoute}
        activeCategory={currentRoute === 'shop' ? selectedCategory : activeTopCategory}
        searchQuery={searchQuery}
        cartCount={totalCount}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={(route) => navigate(route)}
        onTopNavSelect={handleTopNavSelect}
        onSelectTopCategory={handleSelectTopCategory}
        onOpenCart={openCart}
      />

      <main className="flex-1">
        {currentRoute === 'home' && (
          <HomePage
            onNavigate={navigate}
            onQuickView={handleOpenQuickView}
            onAddToCart={handleQuickAdd}
          />
        )}

        {currentRoute === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            selectedGrade={selectedGrade}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setActiveTopCategory(cat);
            }}
            onSelectGrade={setSelectedGrade}
            onQuickView={handleOpenQuickView}
            onAddToCart={handleQuickAdd}
            onNavigate={(route) => navigate(route)}
          />
        )}

        {currentRoute === 'materials' && <MaterialsPage onNavigate={navigate} />}

        {currentRoute === 'custom' && (
          <CustomStudioPage prefillFurnitureType={customPrefill} />
        )}

        {currentRoute === 'about' && (
          <AboutPage onNavigate={(route) => navigate(route)} />
        )}

        {currentRoute === 'contact' && <ContactPage />}

        {currentRoute === 'admin' && (
          <AdminPage onNavigate={(route) => navigate(route)} />
        )}

        {(currentRoute === 'privacy' ||
          currentRoute === 'terms' ||
          currentRoute === 'returns') && (
          <LegalPage policy={currentRoute} onNavigate={(route) => navigate(route)} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <QuickViewModal
        product={quickViewProduct}
        initialGrade={quickViewGrade}
        onClose={() => {
          setQuickViewProduct(null);
          setQuickViewGrade(undefined);
        }}
        onSelectProduct={(nextProduct) => {
          setQuickViewProduct(nextProduct);
          setQuickViewGrade(nextProduct.defaultGrade);
        }}
        onAddToCart={handleModalAdd}
        onCustomize={handleCustomizeFromProduct}
        onNavigate={(route) => navigate(route)}
      />

      <CartDrawer onNavigate={(route) => navigate(route)} />

      {lastAddedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-walnut-soft bg-walnut px-4 py-3 text-xs sm:text-sm text-cream warm-shadow max-w-sm"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-amber" aria-hidden="true" />
          <span className="leading-snug">{lastAddedMessage}</span>
          <button
            type="button"
            onClick={openCart}
            className="ml-1 inline-flex items-center gap-1 rounded-md bg-teak px-2.5 py-1 text-xs font-semibold text-cream hover:bg-teak-hover whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShoppingBag className="h-3 w-3" aria-hidden="true" />
            View Cart
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <CartProvider>
        <StorefrontShell />
      </CartProvider>
    </StoreProvider>
  );
}
