import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PageRoute } from '../data/extrovertData';
import { PWAInstallButton } from './PWAInstallControls';

interface HeaderProps {
  activeRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_LINKS: { label: string; route: PageRoute }[] = [
  { label: 'Services', route: 'services' },
  { label: 'About', route: 'about' },
  { label: 'Shop', route: 'shop' },
  { label: 'FAQs', route: 'faqs' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ activeRoute, onNavigate, cartCount, onOpenCart }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (route: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const handlePrimaryAction = () => {
    setMobileMenuOpen(false);
    if (cartCount > 0) {
      onOpenCart();
    } else {
      onNavigate('shop');
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#090B10]/90">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-4">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm"
          aria-label="SignalPulse Home"
        >
          Signal<span className="text-amber-600 dark:text-amber-400">Pulse</span>
        </button>

        {/* Zone 2: 5 single-line text navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = activeRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-sm ${
                  isActive
                    ? 'text-slate-900 dark:text-white after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-amber-500 dark:after:bg-amber-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            {cartCount > 0 ? `Order (${cartCount})` : 'Join Premium'}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-md border border-slate-300 p-2 text-slate-700 hover:text-slate-900 hover:border-slate-400 dark:border-white/15 dark:text-slate-300 dark:hover:text-white dark:hover:border-white/30 cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 dark:border-white/10 dark:bg-[#0D1119] md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            <button
              type="button"
              onClick={() => handleLinkClick('home')}
              className={`text-left py-2 text-sm font-medium ${
                activeRoute === 'home'
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-slate-700 dark:text-slate-300'
              }`}
            >
              Home
            </button>
            {NAV_LINKS.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleLinkClick(item.route)}
                className={`text-left py-2 text-sm font-medium ${
                  activeRoute === item.route
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={handlePrimaryAction}
              className="mt-2 w-full rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#090B10] hover:bg-amber-400"
            >
              {cartCount > 0 ? `Review Order (${cartCount})` : 'Join Premium'}
            </button>
            <div className="pt-1">
              <PWAInstallButton variant="inline" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
