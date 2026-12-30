import { useState } from 'react';
import { Check, ExternalLink, Trash2, X } from 'lucide-react';
import { EXTERNAL_LINKS, ShopProduct } from '../data/extrovertData';

interface CartDrawerProps {
  open: boolean;
  items: ShopProduct[];
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  if (!open) return null;

  const totalUsd = items.reduce((sum, item) => sum + item.priceUsd, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailValid) {
      setError('Enter a valid email address for license & invoice delivery.');
      return;
    }
    if (telegram.trim().length < 2) {
      setError('Enter your Telegram handle so @pushsingnals can activate access.');
      return;
    }
    setError('');
    setConfirmed(true);
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Order summary"
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#0D1119]">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 dark:border-white/10">
          <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Your SignalPulse Order
          </h2>
          <button
            type="button"
            onClick={() => {
              setConfirmed(false);
              onClose();
            }}
            aria-label="Close order drawer"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-5">
          {confirmed ? (
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-6 dark:border-white/10 dark:bg-[#11151E]">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                <Check className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white">
                Order Request Logged
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                We have registered your request for{' '}
                <span className="font-mono text-amber-600 dark:text-amber-400">{telegram}</span>{' '}
                and <span className="font-mono text-slate-900 dark:text-white">{email}</span>.
                Message{' '}
                <span className="font-medium text-slate-900 dark:text-white">
                  {EXTERNAL_LINKS.telegramHandle}
                </span>{' '}
                to complete payment and unlock instant activation.
              </p>
              <a
                href={EXTERNAL_LINKS.pipsGeniusBot}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#090B10] hover:bg-amber-400"
              >
                <span>Complete via {EXTERNAL_LINKS.telegramHandle}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          ) : items.length === 0 ? (
            <p className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
              Your order is currently empty. Select a signal plan, MT5 indicator, or VPS tier from
              the Shop.
            </p>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-white/10 dark:bg-[#11151E]"
                >
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">{item.billing}</div>
                    <div className="mt-0.5 font-display text-sm font-semibold text-slate-900 dark:text-white">
                      {item.name}
                    </div>
                    <div className="mt-1 font-mono text-sm font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                      ${item.priceUsd} USD
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="rounded p-1.5 text-slate-500 hover:bg-slate-200 hover:text-rose-600 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-rose-400 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {!confirmed && items.length > 0 && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="border-t border-slate-200 pt-5 space-y-4 dark:border-white/10"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600 dark:text-slate-400">Order Total</span>
              <span className="font-mono text-xl font-bold text-slate-900 dark:text-white tabular-nums">
                ${totalUsd} USD
              </span>
            </div>

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Delivery Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
              />
            </label>

            <label className="block">
              <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                Telegram Username
              </span>
              <input
                type="text"
                required
                value={telegram}
                onChange={(e) => setTelegram(e.target.value)}
                placeholder="@yourhandle"
                className="mt-1 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
              />
            </label>

            {error && (
              <p role="alert" className="text-xs text-rose-600 dark:text-rose-400">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full rounded-md bg-amber-500 px-4 py-3 text-sm font-semibold text-[#090B10] hover:bg-amber-400 cursor-pointer"
            >
              Submit Order &amp; Activate
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
