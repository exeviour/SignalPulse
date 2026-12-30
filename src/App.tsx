import { useState } from 'react';
import { Send } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { OfflineIndicator, PWAInstallButton } from './components/PWAInstallControls';
import {
  AboutView,
  ContactView,
  FaqsView,
  ServicesView,
  ShopView,
} from './components/SubViews';
import { EXTERNAL_LINKS, PageRoute, ShopProduct } from './data/extrovertData';

export default function App() {
  const [route, setRoute] = useState<PageRoute>('home');
  const [serviceAnchor, setServiceAnchor] = useState<string | null>(null);
  const [shopCategory, setShopCategory] = useState<'all' | ShopProduct['category']>('all');
  const [cartItems, setCartItems] = useState<ShopProduct[]>([]);
  const [cartOpen, setCartOpen] = useState(false);

  const handleNavigate = (nextRoute: PageRoute, anchor?: string) => {
    setRoute(nextRoute);
    setServiceAnchor(anchor ?? null);
    if (!anchor) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleAddToCart = (product: ShopProduct) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.id === product.id)) return prev;
      return [...prev, product];
    });
    setCartOpen(true);
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-[#090B10] dark:text-slate-100">
      <Header
        activeRoute={route}
        onNavigate={(r) => handleNavigate(r)}
        cartCount={cartItems.length}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {route === 'home' && <HomeView onNavigate={handleNavigate} />}
        {route === 'services' && (
          <ServicesView
            focusSection={serviceAnchor}
            onNavigate={(r) => handleNavigate(r)}
            onSelectShopCategory={setShopCategory}
          />
        )}
        {route === 'about' && <AboutView onNavigate={(r) => handleNavigate(r)} />}
        {route === 'shop' && (
          <ShopView
            selectedCategory={shopCategory}
            onCategoryChange={setShopCategory}
            onAddToCart={handleAddToCart}
            cartIds={cartItems.map((i) => i.id)}
            onOpenCart={() => setCartOpen(true)}
          />
        )}
        {route === 'faqs' && <FaqsView />}
        {route === 'contact' && <ContactView />}
      </main>

      <Footer onNavigate={(r) => handleNavigate(r)} />

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      <OfflineIndicator />
      <PWAInstallButton variant="floating" />

      {/* Compact floating Telegram shortcut */}
      <a
        href={EXTERNAL_LINKS.pipsGeniusBot}
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on Telegram @pushsingnals"
        aria-label="Chat with SignalPulse on Telegram @pushsingnals"
        className="fixed bottom-5 right-5 z-30 inline-flex h-12 w-12 items-center justify-center rounded-full bg-amber-500 text-[#090B10] shadow-lg transition-transform hover:scale-105 hover:bg-amber-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
      >
        <Send className="h-5 w-5" />
      </a>
    </div>
  );
}
