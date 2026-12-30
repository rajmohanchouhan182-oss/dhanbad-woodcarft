import { CheckCircle2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header, TopNavTarget } from './components/Header';
import { QuickViewModal } from './components/QuickViewModal';
import { AddToCartOptions, CartProvider, useCart } from './context/CartContext';
import { StoreProvider } from './context/StoreContext';
import { parseHashRoute, RouteId } from './data/brand';
import { WoodGradeId } from './data/pricing';
import { Category, Product } from './data/products';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { CustomStudioPage } from './pages/CustomStudioPage';
import { HiddenAdminRoute } from './pages/HiddenAdminRoute';
import { HomePage } from './pages/HomePage';
import { LegalPage } from './pages/LegalPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ShopPage } from './pages/ShopPage';

function isAdminPath(): boolean {
  if (typeof window === 'undefined') return false;
  const cleanedPath = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  return cleanedPath === '/admin' || window.location.hash.replace(/^#/, '').split('?')[0].toLowerCase() === 'admin';
}

function StorefrontApp() {
  const { totalCount, lastAddedMessage, openCart, addToCart } = useCart();

  const [showHiddenAdmin, setShowHiddenAdmin] = useState<boolean>(() => isAdminPath());
  const [route, setRoute] = useState<RouteId>(() => parseHashRoute(window.location.hash));
  const [selectedCategory, setSelectedCategory] = useState<'All' | Category>('All');
  const [selectedGrade, setSelectedGrade] = useState<'all' | WoodGradeId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [quickViewState, setQuickViewState] = useState<{
    product: Product | null;
    initialGrade?: WoodGradeId;
  }>({ product: null });
  const [customPrefill, setCustomPrefill] = useState<string | undefined>(undefined);

  useEffect(() => {
    const syncLocation = () => {
      if (isAdminPath()) {
        setShowHiddenAdmin(true);
        return;
      }
      setShowHiddenAdmin(false);
      setRoute(parseHashRoute(window.location.hash));
    };

    window.addEventListener('hashchange', syncLocation);
    window.addEventListener('popstate', syncLocation);
    return () => {
      window.removeEventListener('hashchange', syncLocation);
      window.removeEventListener('popstate', syncLocation);
    };
  }, []);

  const exitHiddenAdmin = useCallback(() => {
    try {
      window.history.pushState(null, '', '/');
    } catch {
      // Fallback if pushState is restricted
    }
    window.location.hash = 'home';
    setShowHiddenAdmin(false);
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigate = useCallback(
    (
      nextRoute: RouteId,
      category?: 'All' | Category,
      grade?: 'all' | WoodGradeId
    ) => {
      if (nextRoute === 'admin') {
        try {
          window.history.pushState(null, '', '/admin');
        } catch {
          // Ignore
        }
        setShowHiddenAdmin(true);
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }

      if (category !== undefined) {
        setSelectedCategory(category);
      }
      if (grade !== undefined) {
        setSelectedGrade(grade);
      }

      if (window.location.hash !== `#${nextRoute}`) {
        window.location.hash = nextRoute;
      }
      setShowHiddenAdmin(false);
      setRoute(nextRoute);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleTopNavSelect = useCallback(
    (target: TopNavTarget) => {
      if (target === 'home') {
        setSelectedCategory('All');
        setRoute('home');
        if (window.location.hash !== '#home') window.location.hash = 'home';
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      if (target === 'about') {
        navigate('about');
        return;
      }
      if (target === 'contact') {
        navigate('contact');
        return;
      }
      if (target === 'catalog') {
        navigate('shop', 'All', 'all');
      }
    },
    [navigate]
  );

  const handleSelectTopCategory = useCallback(
    (category: 'All' | Category) => {
      setSelectedCategory(category);
      setSelectedGrade('all');
      setSearchQuery('');
      if (route !== 'shop') {
        setRoute('shop');
        if (window.location.hash !== '#shop') {
          window.location.hash = 'shop';
        }
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [route]
  );

  const handleSearchSubmit = useCallback(
    (value: string) => {
      setSearchQuery(value);
      setSelectedCategory('All');
      setSelectedGrade('all');
      navigate('shop', 'All', 'all');
    },
    [navigate]
  );

  const handleQuickView = useCallback((product: Product, initialGrade?: WoodGradeId) => {
    setQuickViewState({ product, initialGrade });
  }, []);

  const handleAddToCartSimple = useCallback(
    (product: Product, selectedGradeArg?: WoodGradeId) => {
      addToCart(product, { grade: selectedGradeArg });
    },
    [addToCart]
  );

  const handleAddToCartConfigured = useCallback(
    (product: Product, options: AddToCartOptions) => {
      addToCart(product, options);
    },
    [addToCart]
  );

  const handleCustomize = useCallback(
    (product: Product) => {
      setCustomPrefill(`${product.name} (${product.category})`);
      setQuickViewState({ product: null });
      navigate('custom');
    },
    [navigate]
  );

  // Completely isolated hidden /admin route (no public navbar/footer)
  if (showHiddenAdmin) {
    return <HiddenAdminRoute onExitToStore={exitHiddenAdmin} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream text-walnut selection:bg-amber-soft selection:text-walnut">
      <Header
        currentRoute={route}
        activeCategory={selectedCategory}
        searchQuery={searchQuery}
        cartCount={totalCount}
        onSearchChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onNavigate={navigate}
        onTopNavSelect={handleTopNavSelect}
        onSelectTopCategory={handleSelectTopCategory}
        onOpenCart={openCart}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onQuickView={handleQuickView}
            onAddToCart={handleAddToCartSimple}
          />
        )}

        {route === 'shop' && (
          <ShopPage
            selectedCategory={selectedCategory}
            selectedGrade={selectedGrade}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            onSelectCategory={setSelectedCategory}
            onSelectGrade={setSelectedGrade}
            onQuickView={handleQuickView}
            onAddToCart={handleAddToCartSimple}
            onNavigate={navigate}
          />
        )}

        {route === 'materials' && <MaterialsPage onNavigate={navigate} />}

        {route === 'custom' && <CustomStudioPage prefillFurnitureType={customPrefill} />}

        {route === 'about' && <AboutPage onNavigate={navigate} />}

        {route === 'contact' && <ContactPage />}

        {(route === 'privacy' || route === 'terms' || route === 'returns') && (
          <LegalPage policy={route} onNavigate={navigate} />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <QuickViewModal
        product={quickViewState.product}
        initialGrade={quickViewState.initialGrade}
        onClose={() => setQuickViewState({ product: null })}
        onSelectProduct={(product) => setQuickViewState({ product })}
        onAddToCart={handleAddToCartConfigured}
        onCustomize={handleCustomize}
        onNavigate={navigate}
      />

      <CartDrawer onNavigate={navigate} />

      {/* Subtle Added-to-Cart Toast */}
      {lastAddedMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-lg border border-walnut-soft bg-walnut px-4 py-3 text-xs sm:text-sm font-medium text-cream shadow-lg"
        >
          <CheckCircle2 className="h-4 w-4 text-amber shrink-0" aria-hidden="true" />
          <span>{lastAddedMessage}</span>
        </div>
      )}
    </div>
  );
}

export function App() {
  return (
    <StoreProvider>
      <CartProvider>
        <StorefrontApp />
      </CartProvider>
    </StoreProvider>
  );
}

export default App;
