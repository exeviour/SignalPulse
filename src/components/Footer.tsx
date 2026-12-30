import { EXTERNAL_LINKS, PageRoute } from '../data/extrovertData';
import { PWAInstallButton } from './PWAInstallControls';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-[#07090D]">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white cursor-pointer"
            >
              Signal<span className="text-amber-600 dark:text-amber-400">Pulse</span>
            </button>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Precision trading, consistent income. Signals, custom MT5 spike indicators, mentorship,
              and VPS infrastructure for Forex &amp; Volatility Indices traders.
            </p>
            <div className="mt-5">
              <PWAInstallButton variant="inline" />
            </div>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Company
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('shop')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Shop &amp; Plans
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faqs')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  FAQs
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
              Connect
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={EXTERNAL_LINKS.pipsGeniusBot}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  Telegram Channel · {EXTERNAL_LINKS.telegramHandle}
                </a>
              </li>
              <li>
                <a
                  href={EXTERNAL_LINKS.phoneHref}
                  className="font-mono tabular-nums hover:text-amber-600 dark:hover:text-amber-400 transition-colors"
                >
                  {EXTERNAL_LINKS.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${EXTERNAL_LINKS.email}`}
                  className="hover:text-slate-900 dark:hover:text-white transition-colors"
                >
                  {EXTERNAL_LINKS.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 dark:border-white/10 sm:flex-row sm:items-center sm:justify-between">
          <div>© 2026 SignalPulse Trading</div>
          <div>High Risk Investment · Trade Responsibly · No Guarantee of Profits</div>
        </div>
      </div>
    </footer>
  );
}
