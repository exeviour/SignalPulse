import { ArrowRight } from 'lucide-react';
import { PageRoute, SERVICES_LIST, WHY_CHOOSE_US } from '../data/extrovertData';
import { HeroSection } from './HeroSection';
import { SignalWorkbench } from './SignalWorkbench';

interface HomeViewProps {
  onNavigate: (route: PageRoute, serviceAnchor?: string) => void;
}

export function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <>
      <HeroSection onNavigate={onNavigate} />

      {/* Why Traders Choose Us */}
      <section className="bg-slate-50 py-20 dark:bg-[#090B10] lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Why Us</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Why Traders Choose Us
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
              SignalPulse brings together experienced synthetic index and Forex analysts, custom
              MQL5 tooling, structured mentorship, and peer accountability so every trade has a
              documented edge.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-slate-200 bg-slate-200 dark:border-white/10 dark:bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item) => (
              <div key={item.index} className="bg-white p-7 dark:bg-[#0E121A]">
                <div className="font-mono text-xs font-medium text-amber-600 dark:text-amber-400 tabular-nums">
                  {item.index}
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview (Asymmetric Editorial Grid) */}
      <section className="border-t border-slate-200 bg-slate-100/70 py-20 dark:border-white/10 dark:bg-[#0C0F16] lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-amber-600 dark:text-amber-400">What We Offer</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
                Our Trading Services
              </h2>
              <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
                Precision trading, consistent income.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Marquee Indicator Card with Visual */}
            <div className="flex flex-col justify-between overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11151E] lg:col-span-7">
              <div className="p-7 sm:p-8">
                <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                    {SERVICES_LIST[1].index}.
                  </span>
                  <span>{SERVICES_LIST[1].kicker}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                  {SERVICES_LIST[1].title}
                </h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {SERVICES_LIST[1].summary}
                </p>
                <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-3">
                  {SERVICES_LIST[1].bullets.map((b) => (
                    <li key={b} className="border-t border-slate-200 pt-2.5 dark:border-white/10">
                      {b}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'indicators')}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer"
                >
                  <span>{SERVICES_LIST[1].ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[16/9] w-full overflow-hidden border-t border-slate-200 bg-[#090B10] dark:border-white/10">
                <img
                  src="/src/assets/images/indicator_spike_visual_1798635901820.jpg"
                  alt={SERVICES_LIST[1].imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Right Stack: Signals & Mentorship */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              {[SERVICES_LIST[0], SERVICES_LIST[2]].map((service) => (
                <div
                  key={service.id}
                  className="flex flex-1 flex-col justify-between rounded-lg border border-slate-200 bg-white p-7 dark:border-white/10 dark:bg-[#11151E]"
                >
                  <div>
                    <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                        {service.index}.
                      </span>
                      <span>{service.kicker}</span>
                    </div>
                    <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {service.summary}
                    </p>
                    <ul className="mt-4 space-y-1.5 text-sm text-slate-500 dark:text-slate-400">
                      {service.bullets.map((b) => (
                        <li key={b}>· {b}</li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigate('services', service.id)}
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer self-start"
                  >
                    <span>{service.ctaLabel}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Full-width VPS Infrastructure row */}
            <div className="grid grid-cols-1 items-stretch overflow-hidden rounded-lg border border-slate-200 bg-white dark:border-white/10 dark:bg-[#11151E] lg:col-span-12 lg:grid-cols-12">
              <div className="flex flex-col justify-between p-7 sm:p-8 lg:col-span-7">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono text-amber-600 dark:text-amber-400 tabular-nums">
                      {SERVICES_LIST[3].index}.
                    </span>
                    <span>{SERVICES_LIST[3].kicker}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold text-slate-900 dark:text-white">
                    {SERVICES_LIST[3].title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {SERVICES_LIST[3].summary}
                  </p>
                  <ul className="mt-5 grid grid-cols-1 gap-2 text-sm text-slate-700 dark:text-slate-300 sm:grid-cols-3">
                    {SERVICES_LIST[3].bullets.map((b) => (
                      <li key={b} className="border-t border-slate-200 pt-2.5 dark:border-white/10">
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('services', 'vps')}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 hover:text-amber-500 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer self-start"
                >
                  <span>{SERVICES_LIST[3].ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
              <div className="relative min-h-[220px] border-t border-slate-200 bg-[#090B10] dark:border-white/10 lg:col-span-5 lg:border-t-0 lg:border-l">
                <img
                  src="/src/assets/images/vps_infrastructure_1798635900929.jpg"
                  alt={SERVICES_LIST[3].imageAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Live Signal Preview & Risk Estimator */}
      <SignalWorkbench />

      {/* Testimonial + Final CTA + Risk Disclosure */}
      <section className="border-t border-slate-200 bg-slate-100/70 py-20 dark:border-white/10 dark:bg-[#0C0F16] lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6 space-y-14">
          {/* Attributable Testimonial */}
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote className="font-display text-xl font-medium leading-relaxed text-slate-900 dark:text-white sm:text-2xl">
              &ldquo;SignalPulse isn&apos;t just a service provider — it&apos;s a community where
              real traders help each other succeed. The transparency, support, and genuine
              expertise transformed how I manage entries and drawdown on synthetic indices.&rdquo;
            </blockquote>
            <figcaption className="mt-5 text-sm text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-slate-900 dark:text-white">Sarah M.</span> ·
              Synthetic Indices Trader · Community Member since 2023
            </figcaption>
          </figure>

          {/* Final CTA Banner */}
          <div className="rounded-lg border border-slate-200 bg-white px-6 py-12 text-center dark:border-white/10 dark:bg-[#11151E] sm:px-12">
            <h2 className="font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              Ready to Start Trading Successfully?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600 dark:text-slate-300">
              Join thousands of traders who rely on our signals, custom MT5 indicators, and 24/7
              infrastructure every trading session.
            </p>
            <div className="mt-7 flex justify-center">
              <button
                type="button"
                onClick={() => onNavigate('shop')}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-7 py-3.5 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>View Plans &amp; Join Now</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
              Need help selecting a tool? Message @pushsingnals on Telegram or call +263 77 822
              2492 anytime to assist with your order.
            </p>
          </div>

          {/* Institutional Risk Disclosure */}
          <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-white/10 dark:bg-[#090B10] sm:p-8">
            <p className="text-xs font-semibold tracking-wide text-amber-600 dark:text-amber-400">
              Risk Disclosure
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Trading Forex, options, or synthetic indices carries high risk. Do not invest money
              you cannot afford to lose. Results vary, and past performance is not a guarantee of
              future returns. Always trade responsibly and consider seeking advice from an
              independent financial advisor if you are unsure about the risks involved.
            </p>
            <div className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-white/10">
              High Risk Investment · Trade Responsibly · No Guarantee of Profits
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
