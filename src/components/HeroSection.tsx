import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { HERO_SLIDES, PageRoute, STAT_METRICS } from '../data/extrovertData';

interface HeroSectionProps {
  onNavigate: (route: PageRoute) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const current = HERO_SLIDES[activeSlide];

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative overflow-hidden border-b border-slate-200 dark:border-white/10 bg-[#090B10]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background editorial studio photography with measured contrast scrim */}
      <div className="relative min-h-[540px] lg:min-h-[600px] flex items-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(245,158,11,0.14),transparent_55%),linear-gradient(135deg,#090B10_0%,#111623_100%)]"
        />
        <img
          src="/src/assets/images/hero_trading_desk_1798635900976.jpg"
          alt="Institutional Forex and Volatility Indices trading workstation"
          referrerPolicy="no-referrer"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#090B10] via-[#090B10]/85 to-[#090B10]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#090B10] via-transparent to-[#090B10]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-6 py-20 lg:py-28">
          <div className="max-w-2xl">
            <p className="text-sm font-medium tracking-wide text-amber-400">
              {current.eyebrow}
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-white">
              {current.title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {current.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              {current.ctaType === 'route' ? (
                <button
                  type="button"
                  onClick={() => onNavigate(current.ctaTarget as PageRoute)}
                  className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span>{current.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href={current.ctaTarget}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-6 py-3 text-sm font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <span>{current.ctaLabel}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              )}

              {/* Clean interactive slide controls */}
              <div className="flex items-center gap-2" role="group" aria-label="Hero slide controls">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#11151E]/80 text-slate-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                <div className="flex items-center gap-1 rounded-md border border-white/10 bg-[#11151E]/80 p-1">
                  {HERO_SLIDES.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      aria-label={`Slide ${idx + 1}: ${slide.title}`}
                      className={`px-2.5 py-1.5 font-mono text-xs tabular-nums rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        activeSlide === idx
                          ? 'bg-amber-500 font-semibold text-[#090B10]'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next slide"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-white/15 bg-[#11151E]/80 text-slate-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Signature amber spike-waveform divider */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-10 mx-auto max-w-[1200px] px-6">
          <svg
            viewBox="0 0 1180 38"
            preserveAspectRatio="none"
            className="h-8 w-full opacity-90"
            aria-hidden="true"
          >
            <polyline
              points="0,28 90,28 150,8 230,24 300,13 380,28 460,5 540,21 620,11 700,26 780,15 860,24 940,7 1020,21 1100,16 1180,28"
              fill="none"
              stroke="#f59e0b"
              strokeWidth="2"
            />
          </svg>
        </div>
      </div>

      {/* Full-width 4-column KPI strip below hero */}
      <div className="border-t border-slate-200 bg-white dark:border-white/10 dark:bg-[#0D1017]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-slate-200 dark:divide-white/10 sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
          {STAT_METRICS.map((stat) => (
            <div key={stat.label} className="px-6 py-7">
              <div className="font-mono text-2xl font-semibold tracking-tight text-slate-900 dark:text-white tabular-nums sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-amber-600 dark:text-amber-400">
                {stat.label}
              </div>
              <div className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{stat.detail}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
