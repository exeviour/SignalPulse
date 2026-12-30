import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  ExternalLink,
  Mail,
  Phone,
  Search,
} from 'lucide-react';
import {
  EXTERNAL_LINKS,
  FAQ_ITEMS,
  PageRoute,
  SERVICES_LIST,
  SHOP_PRODUCTS,
  ShopProduct,
  STAT_METRICS,
} from '../data/extrovertData';

interface ServicesViewProps {
  focusSection?: string | null;
  onNavigate: (route: PageRoute) => void;
  onSelectShopCategory: (category: 'all' | ShopProduct['category']) => void;
}

export function ServicesView({
  focusSection,
  onNavigate,
  onSelectShopCategory,
}: ServicesViewProps) {
  useEffect(() => {
    if (!focusSection) return;
    const el = document.getElementById(`service-${focusSection}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [focusSection]);

  return (
    <div className="bg-slate-50 py-16 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Trading Services</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            Tools &amp; signals built for disciplined execution
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            Every SignalPulse service targets a concrete execution bottleneck — from confirmed entry
            levels and spike exhaustion indicators to structured mentorship and always-on VPS hosting.
          </p>
        </div>

        <div className="mt-14 space-y-10">
          {SERVICES_LIST.map((service) => (
            <article
              key={service.id}
              id={`service-${service.id}`}
              className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11151E] lg:grid-cols-12"
            >
              <div
                className={`flex flex-col justify-between p-8 sm:p-10 ${
                  service.image ? 'lg:col-span-7' : 'lg:col-span-12'
                }`}
              >
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                      {service.index}.
                    </span>
                    <span>{service.kicker}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 dark:border-white/10 sm:grid-cols-3">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="text-sm text-slate-700 dark:text-slate-300">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectShopCategory(service.id as ShopProduct['category']);
                      onNavigate('shop');
                    }}
                    className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-2.5 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <a
                    href={EXTERNAL_LINKS.pipsGeniusBot}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:text-slate-300 dark:hover:border-white/30 dark:hover:text-white whitespace-nowrap shrink-0"
                  >
                    <span>Ask on Telegram</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {service.image && (
                <div className="relative min-h-[240px] border-t border-slate-200 bg-[#090B10] dark:border-white/10 lg:col-span-5 lg:border-t-0 lg:border-l">
                  <img
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

interface AboutViewProps {
  onNavigate: (route: PageRoute) => void;
}

export function AboutView({ onNavigate }: AboutViewProps) {
  return (
    <div className="bg-slate-50 py-16 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
                About SignalPulse
              </p>
              <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                Built by active synthetic and Forex traders
              </h1>
              <p className="mt-5 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                SignalPulse started with a straightforward goal: remove guesswork from high-speed
                Volatility Indices and Boom &amp; Crash markets. Over five years of live trading
                across Deriv, Weltrade, and spot Forex, we turned repeatable technical frameworks
                into clear signals, non-repainting MT5 indicators, and practical education.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
                We prioritize risk definition over hype. Every signal lists its invalidation stop
                loss before entry, and our public Telegram channel ({EXTERNAL_LINKS.telegramHandle})
                lets prospective members inspect market commentary openly before joining VIP.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-5 py-3 text-sm font-semibold text-[#090B10] hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Explore Plans &amp; Tools</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={EXTERNAL_LINKS.derivTelegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 hover:border-slate-400 hover:text-slate-950 dark:border-white/15 dark:text-slate-200 dark:hover:border-white/30 dark:hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Join {EXTERNAL_LINKS.telegramHandle}</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="overflow-hidden rounded-lg border border-slate-200 bg-[#090B10] dark:border-white/10 lg:col-span-6">
            <img
              src="/src/assets/images/hero_trading_desk_1798635900976.jpg"
              alt="SignalPulse market research desk"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover min-h-[320px]"
            />
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#11151E] sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          {STAT_METRICS.map((metric) => (
            <div key={metric.label} className="p-6">
              <div className="font-mono text-2xl font-semibold text-slate-900 dark:text-white tabular-nums sm:text-3xl">
                {metric.value}
              </div>
              <div className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                {metric.label}
              </div>
              <div className="mt-1 text-xs text-slate-500 dark:text-slate-400">{metric.detail}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#11151E]">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              SignalPulse Telegram ({EXTERNAL_LINKS.telegramHandle})
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Dedicated coverage for Boom 300/500/1000, Crash 300/500/1000, Step Index, Volatility
              10–100 indices, and Weltrade Synthetics.
            </p>
            <a
              href={EXTERNAL_LINKS.derivTelegram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
            >
              <span>Open {EXTERNAL_LINKS.telegramHandle}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#11151E]">
            <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
              Direct Support Desk
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Speak directly with our onboarding team for VIP setup, MT5 indicator installation, or
              VPS configuration.
            </p>
            <a
              href={EXTERNAL_LINKS.phoneHref}
              className="mt-5 inline-flex items-center gap-2 font-mono text-sm font-semibold text-amber-600 tabular-nums hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300"
            >
              <span>{EXTERNAL_LINKS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ShopViewProps {
  selectedCategory: 'all' | ShopProduct['category'];
  onCategoryChange: (cat: 'all' | ShopProduct['category']) => void;
  onAddToCart: (product: ShopProduct) => void;
  cartIds: string[];
  onOpenCart: () => void;
}

const SHOP_FILTERS: { id: 'all' | ShopProduct['category']; label: string }[] = [
  { id: 'all', label: 'All Products' },
  { id: 'signals', label: 'Signals' },
  { id: 'indicators', label: 'Indicators' },
  { id: 'mentorship', label: 'Mentorship' },
  { id: 'vps', label: 'VPS Hosting' },
];

export function ShopView({
  selectedCategory,
  onCategoryChange,
  onAddToCart,
  cartIds,
  onOpenCart,
}: ShopViewProps) {
  const filtered =
    selectedCategory === 'all'
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-slate-50 py-16 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
              SignalPulse Shop
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
              Plans, MQL5 Indicators &amp; Trading VPS
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300">
              Select the signals plan, spike detector license, or infrastructure tier that fits your
              trading schedule.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 self-start dark:border-white/10 dark:bg-[#11151E]"
            role="tablist"
            aria-label="Product category filter"
          >
            {SHOP_FILTERS.map((filter) => {
              const active = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onCategoryChange(filter.id)}
                  className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-[#090B10] font-semibold'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product) => {
            const inCart = cartIds.includes(product.id);
            return (
              <div
                key={product.id}
                className={`flex flex-col justify-between rounded-lg border p-7 ${
                  product.featured
                    ? 'border-amber-500/60 bg-white dark:border-amber-500/40 dark:bg-[#131823]'
                    : 'border-slate-200 bg-white dark:border-white/10 dark:bg-[#11151E]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{product.billing}</span>
                    {product.featured && (
                      <span className="font-medium text-amber-600 dark:text-amber-400">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h2 className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
                    {product.name}
                  </h2>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-mono text-3xl font-bold text-slate-900 dark:text-white tabular-nums">
                      ${product.priceUsd}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">USD</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {product.summary}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-700 dark:border-white/10 dark:text-slate-300">
                    {product.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 border-t border-slate-200 pt-5 dark:border-white/10">
                  <div className="text-xs text-slate-500 dark:text-slate-400">{product.delivery}</div>
                  {inCart ? (
                    <button
                      type="button"
                      onClick={onOpenCart}
                      className="mt-3 w-full rounded-md border border-amber-500/60 bg-amber-500/15 px-4 py-2.5 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-500 hover:text-[#090B10] dark:border-amber-400/50 dark:text-amber-300 cursor-pointer"
                    >
                      Added · Review Order
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onAddToCart(product)}
                      className="mt-3 w-full rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 cursor-pointer"
                    >
                      Select Plan
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function FaqsView() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | 'Signals' | 'Indicators' | 'Brokers' | 'Billing & VPS'>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const categories: ('All' | 'Signals' | 'Indicators' | 'Brokers' | 'Billing & VPS')[] = [
    'All',
    'Signals',
    'Indicators',
    'Brokers',
    'Billing & VPS',
  ];

  const matching = FAQ_ITEMS.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
    return matchesCategory && matchesQuery;
  });

  return (
    <div className="bg-slate-50 py-16 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[900px] px-6">
        <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
          Frequently Asked Questions
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl">
          Everything you need before getting started
        </h1>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search signals, MT5, Deriv, Weltrade, VPS..."
              aria-label="Search frequently asked questions"
              className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#11151E] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
            />
          </div>

          <div className="flex flex-wrap gap-1 rounded-md border border-slate-200 bg-white p-1 dark:border-white/10 dark:bg-[#11151E]">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  category === cat
                    ? 'bg-amber-500 text-[#090B10] font-semibold'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#11151E]">
          {matching.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-600 dark:text-slate-400">
              No questions matched &ldquo;{query}&rdquo;. Try clearing your search filter or message{' '}
              <a
                href={EXTERNAL_LINKS.pipsGeniusBot}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-600 dark:text-amber-400 underline"
              >
                {EXTERNAL_LINKS.telegramHandle}
              </a>
              .
            </div>
          ) : (
            matching.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-white/[0.02] cursor-pointer"
                  >
                    <div>
                      <div className="text-xs text-amber-600 dark:text-amber-400">
                        {faq.category}
                      </div>
                      <div className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white">
                        {faq.question}
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-400 shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-amber-600 dark:text-amber-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [telegram, setTelegram] = useState('');
  const [topic, setTopic] = useState('VIP Signals Onboarding');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (name.trim().length < 2) {
      setError('Please enter your name.');
      return;
    }
    if (!emailValid) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please provide at least a brief message (10+ characters).');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 py-16 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
              Contact Support
            </p>
            <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-slate-900 dark:text-white">
              Speak directly with the SignalPulse desk
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Questions about Deriv or Weltrade indicator setup, VIP onboarding, or VPS deployment?
              Reach us via the form or connect directly on Telegram, email, or phone.
            </p>

            <div className="mt-8 space-y-4 border-t border-slate-200 pt-8 text-sm dark:border-white/10">
              <a
                href={EXTERNAL_LINKS.pipsGeniusBot}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-slate-700 hover:text-amber-600 dark:text-slate-300 dark:hover:text-amber-400"
              >
                <ExternalLink className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Telegram · {EXTERNAL_LINKS.telegramHandle}</span>
              </a>
              <a
                href={EXTERNAL_LINKS.phoneHref}
                className="flex items-center gap-3 font-mono text-slate-700 tabular-nums hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <Phone className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{EXTERNAL_LINKS.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${EXTERNAL_LINKS.email}`}
                className="flex items-center gap-3 text-slate-700 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              >
                <Mail className="h-4 w-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>{EXTERNAL_LINKS.email}</span>
              </a>
            </div>
          </div>

          <div className="rounded-lg border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#11151E] sm:p-9 lg:col-span-7">
            {submitted ? (
              <div className="py-8">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <Check className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  Inquiry received
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  Thanks, {name}. Our admin desk has logged your inquiry regarding{' '}
                  <span className="font-medium text-slate-900 dark:text-white">{topic}</span> and
                  will reply to{' '}
                  <span className="font-mono text-amber-600 dark:text-amber-400">{email}</span>
                  {telegram ? ` (${telegram})` : ''}. For immediate onboarding, you can also
                  message{' '}
                  <a
                    href={EXTERNAL_LINKS.pipsGeniusBot}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-600 dark:text-amber-400 underline"
                  >
                    {EXTERNAL_LINKS.telegramHandle}
                  </a>{' '}
                  or call{' '}
                  <a
                    href={EXTERNAL_LINKS.phoneHref}
                    className="font-mono text-slate-900 dark:text-white underline"
                  >
                    {EXTERNAL_LINKS.phoneDisplay}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-6 rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-800 hover:border-slate-400 dark:border-white/15 dark:text-white dark:hover:border-white/30 cursor-pointer"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Full Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Sarah M."
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Email Address
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="trader@example.com"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Telegram Handle (Optional)
                    </span>
                    <input
                      type="text"
                      value={telegram}
                      onChange={(e) => setTelegram(e.target.value)}
                      placeholder="@yourhandle"
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
                    />
                  </label>

                  <label className="block">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Topic
                    </span>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:focus:border-amber-400"
                    >
                      <option>VIP Signals Onboarding</option>
                      <option>Golden Spike Detector (MT5)</option>
                      <option>Weltrade Spike Sentinel</option>
                      <option>Mentorship Cohort</option>
                      <option>Trading VPS Hosting</option>
                    </select>
                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us which broker (Deriv, Weltrade, FX) and service you are interested in..."
                    className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:placeholder:text-slate-500 dark:focus:border-amber-400"
                  />
                </label>

                {error && (
                  <p role="alert" className="text-sm text-rose-600 dark:text-rose-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 cursor-pointer"
                >
                  <span>Send Message</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
