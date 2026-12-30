import { useState } from 'react';
import { ArrowDownRight, ArrowUpRight, Check, Copy, ExternalLink } from 'lucide-react';
import { EXTERNAL_LINKS, SIGNAL_SETUPS } from '../data/extrovertData';

export function SignalWorkbench() {
  const [selectedId, setSelectedId] = useState(SIGNAL_SETUPS[0].id);
  const [accountBalance, setAccountBalance] = useState<string>('1000');
  const [riskPercent, setRiskPercent] = useState<string>('2');
  const [copied, setCopied] = useState(false);

  const activeSignal = SIGNAL_SETUPS.find((s) => s.id === selectedId) ?? SIGNAL_SETUPS[0];

  const numericBalance = Math.max(0, parseFloat(accountBalance) || 0);
  const numericRiskPct = Math.min(25, Math.max(0.1, parseFloat(riskPercent) || 0));
  const riskUsd = (numericBalance * numericRiskPct) / 100;
  const stopDistance = Math.abs(activeSignal.entry - activeSignal.sl);
  const rawLots =
    stopDistance > 0 && activeSignal.pointValuePerLot > 0
      ? riskUsd / (stopDistance * activeSignal.pointValuePerLot)
      : 0;
  const suggestedLots = Math.max(0.01, Math.round(rawLots * 100) / 100);

  const formatPrice = (val: number) => val.toFixed(2);

  const handleCopySignal = async () => {
    const text = [
      `${activeSignal.pair} — ${activeSignal.direction}`,
      `Entry: ${formatPrice(activeSignal.entry)}`,
      `TP1: ${formatPrice(activeSignal.tp1)}`,
      `TP2: ${formatPrice(activeSignal.tp2)}`,
      `SL: ${formatPrice(activeSignal.sl)}`,
      `Est. Lot (${numericRiskPct}% of $${numericBalance}): ${suggestedLots.toFixed(2)}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20 dark:border-white/10 dark:bg-[#090B10] lg:py-24">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left column: Signal delivery explanation + Risk Calculator + Telegram */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Live Preview</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                See exactly what a signal looks like
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Every alert specifies entry, stop-loss, and two structured take-profit targets —
                delivered simultaneously to Telegram, MT5, or email so your risk is defined before
                you place the order.
              </p>

              {/* Interactive Position Risk Calculator */}
              <div className="mt-8 rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#11151E]">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                    Position Risk Estimator
                  </h3>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    R:R {activeSignal.rr}
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                      Account Balance (USD)
                    </span>
                    <input
                      type="number"
                      min="10"
                      step="50"
                      value={accountBalance}
                      onChange={(e) => setAccountBalance(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:focus:border-amber-400"
                    />
                  </label>

                  <label className="block">
                    <span className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                      Risk per Trade (%)
                    </span>
                    <input
                      type="number"
                      min="0.25"
                      max="10"
                      step="0.25"
                      value={riskPercent}
                      onChange={(e) => setRiskPercent(e.target.value)}
                      className="mt-1.5 w-full rounded-md border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-sm text-slate-900 tabular-nums focus:border-amber-500 focus:outline-none dark:border-white/15 dark:bg-[#090B10] dark:text-white dark:focus:border-amber-400"
                    />
                  </label>
                </div>

                <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-200 pt-4 dark:border-white/10">
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Max Capital Risk
                    </div>
                    <div className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white tabular-nums">
                      ${riskUsd.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 dark:text-slate-400">
                      Reference Lot Size
                    </div>
                    <div className="mt-1 font-mono text-lg font-semibold text-amber-600 dark:text-amber-400 tabular-nums">
                      {suggestedLots.toFixed(2)} lots
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SignalPulse Telegram callout */}
            <div className="mt-6 flex flex-col gap-4 rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#11151E] sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  SignalPulse Telegram ({EXTERNAL_LINKS.telegramHandle})
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                  Receive VIP alerts, MQL5 indicator builds, and onboarding support directly via{' '}
                  {EXTERNAL_LINKS.telegramHandle}.
                </p>
              </div>
              <a
                href={EXTERNAL_LINKS.pipsGeniusBot}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-500 hover:text-[#090B10] dark:text-amber-300 whitespace-nowrap shrink-0"
              >
                <span>Join @pushsingnals</span>
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right column: Interactive Signal Card */}
          <div className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#11151E] sm:p-8 lg:col-span-6">
            <div>
              {/* Instrument Switcher Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 p-1 dark:border-white/10 dark:bg-[#090B10]"
                role="tablist"
                aria-label="Sample signal instruments"
              >
                {SIGNAL_SETUPS.map((setup) => {
                  const active = setup.id === activeSignal.id;
                  return (
                    <button
                      key={setup.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedId(setup.id)}
                      className={`flex-1 rounded px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-amber-500 text-[#090B10] font-semibold'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
                      }`}
                    >
                      {setup.pair}
                    </button>
                  );
                })}
              </div>

              {/* Signal Header */}
              <div className="mt-7 flex items-start justify-between gap-4 border-b border-slate-200 pb-5 dark:border-white/10">
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {activeSignal.broker} · {activeSignal.timeframe}
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                    {activeSignal.pair}
                  </h3>
                </div>

                <div
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 ${
                    activeSignal.direction === 'SELL'
                      ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-500/40 dark:bg-rose-500/10 dark:text-rose-300'
                      : 'border-emerald-300 bg-emerald-50 text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-emerald-300'
                  }`}
                >
                  {activeSignal.direction === 'SELL' ? (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  ) : (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  )}
                  <span>{activeSignal.direction}</span>
                </div>
              </div>

              {/* Tabular Price Levels */}
              <dl className="mt-2 divide-y divide-slate-200 dark:divide-white/10">
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-slate-600 dark:text-slate-400">Entry Price</dt>
                  <dd className="font-mono text-base font-semibold text-slate-900 dark:text-white tabular-nums">
                    {formatPrice(activeSignal.entry)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-slate-600 dark:text-slate-400">Take Profit 1</dt>
                  <dd className="font-mono text-base font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {formatPrice(activeSignal.tp1)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-slate-600 dark:text-slate-400">Take Profit 2</dt>
                  <dd className="font-mono text-base font-semibold text-emerald-600 dark:text-emerald-400 tabular-nums">
                    {formatPrice(activeSignal.tp2)}
                  </dd>
                </div>
                <div className="flex items-center justify-between py-4">
                  <dt className="text-sm text-slate-600 dark:text-slate-400">Stop Loss</dt>
                  <dd className="font-mono text-base font-semibold text-rose-600 dark:text-rose-400 tabular-nums">
                    {formatPrice(activeSignal.sl)}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {activeSignal.notes}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-5 dark:border-white/10">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Sample Setup · Telegram &amp; MT5 Format
              </div>
              <button
                type="button"
                onClick={handleCopySignal}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-800 transition-colors hover:border-amber-500 hover:text-slate-950 dark:border-white/15 dark:bg-[#090B10] dark:text-slate-200 dark:hover:border-amber-400/60 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Signal</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
