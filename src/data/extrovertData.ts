export type PageRoute = 'home' | 'services' | 'about' | 'shop' | 'faqs' | 'contact';

export interface HeroSlide {
  id: number;
  eyebrow: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaType: 'route' | 'external';
  ctaTarget: string;
}

export interface StatMetric {
  value: string;
  label: string;
  detail: string;
}

export interface WhyItem {
  index: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  kicker: string;
  summary: string;
  bullets: string[];
  ctaLabel: string;
  image?: string;
  imageAlt?: string;
}

export interface SignalSetup {
  id: string;
  pair: string;
  broker: string;
  direction: 'SELL' | 'BUY';
  timeframe: string;
  entry: number;
  tp1: number;
  tp2: number;
  sl: number;
  rr: string;
  notes: string;
  pointValuePerLot: number;
}

export interface ShopProduct {
  id: string;
  category: 'signals' | 'indicators' | 'mentorship' | 'vps';
  name: string;
  billing: string;
  priceUsd: number;
  summary: string;
  features: string[];
  delivery: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  category: 'Signals' | 'Indicators' | 'Brokers' | 'Billing & VPS';
  question: string;
  answer: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 0,
    eyebrow: 'Precision trading, consistent profits',
    title: 'Welcome to SignalPulse Trading',
    description:
      'A focused hub for Forex and Volatility Indices traders — delivering confirmed trade setups, custom spike indicators, structured mentorship, and 24/7 VPS execution.',
    ctaLabel: 'Explore About Us',
    ctaType: 'route',
    ctaTarget: 'about',
  },
  {
    id: 1,
    eyebrow: 'Profit from the markets',
    title: 'Proven Volatility Indices Signals & Indicators',
    description:
      'Join over 5,000 traders using our high-accuracy Deriv & Weltrade setups, Golden Spike Detectors, and MT5 tools to manage risk and grow accounts steadily.',
    ctaLabel: 'Visit Shop',
    ctaType: 'route',
    ctaTarget: 'shop',
  },
  {
    id: 2,
    eyebrow: 'Most traders struggle — we can help',
    title: 'Join @pushsingnals on Telegram',
    description:
      'Connect with an active trading community on Telegram for free sample signals, chart breakdowns, study materials, and transparent member results.',
    ctaLabel: 'Join @pushsingnals',
    ctaType: 'external',
    ctaTarget: 'https://t.me/pushsingnals',
  },
];

export const STAT_METRICS: StatMetric[] = [
  { value: '5,000+', label: 'Trusted Traders', detail: 'Active global community' },
  { value: '80–95%', label: 'Success Rate', detail: 'Confirmed setups only' },
  { value: '24/7', label: 'Market Monitoring', detail: 'Synthetics never close' },
  { value: '5+ yrs', label: 'Market Experience', detail: 'Deriv, Weltrade & FX' },
];

export const WHY_CHOOSE_US: WhyItem[] = [
  {
    index: '01',
    title: 'Quality Over Quantity',
    description:
      'Focused, high-probability setups filtered by strict market structure — never signal spam or forced entries.',
  },
  {
    index: '02',
    title: 'Try For Free',
    description:
      'Follow our public Telegram channels at zero cost and review live chart execution before committing to premium.',
  },
  {
    index: '03',
    title: 'Strong Technical Analysis',
    description:
      'Every setup is backed by multi-timeframe price action, volatility regime checks, and liquidity mapping.',
  },
  {
    index: '04',
    title: 'In-Depth Insights',
    description:
      'Receive full chart reasoning alongside entry, stop-loss, and two structured take-profit levels.',
  },
  {
    index: '05',
    title: 'Multi-Channel Delivery',
    description:
      'Instant alerts routed straight to Telegram, MT5 push notifications, or Email so you never miss an execution window.',
  },
  {
    index: '06',
    title: '80–95% Setup Accuracy',
    description:
      'Disciplined filtering removes noisy chop and targets clean spike reactions and directional continuations.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'signals',
    index: '01',
    title: 'Signals',
    kicker: 'High-Accuracy Trading Signals',
    summary:
      'Actionable setups for Deriv Boom & Crash, Volatility Indices, Weltrade Synthetics, and major Forex pairs with clear risk parameters.',
    bullets: [
      'High-accuracy trades with Entry, SL, TP1 & TP2',
      'Instant MT5 + Telegram bot delivery',
      'Full coverage for Deriv & Weltrade accounts',
    ],
    ctaLabel: 'View Signal Plans',
  },
  {
    id: 'indicators',
    index: '02',
    title: 'Indicators',
    kicker: 'Advanced Market Analysis',
    summary:
      'Purpose-built MQL5 indicators engineered to spot exhaustion zones and impending synthetic spikes with zero repainting.',
    bullets: [
      'Golden Spike Detectors for Boom & Crash',
      'Weltrade Spike Sentinel for synthetic pairs',
      'Visual chart markers & instant audio/push alerts',
    ],
    ctaLabel: 'Explore Indicators',
    image: '/src/assets/images/indicator_spike_visual_1798635901820.jpg',
    imageAlt: 'SignalPulse Volatility Index spike detection bands displayed on a dark monitor',
  },
  {
    id: 'mentorship',
    index: '03',
    title: 'Mentorship',
    kicker: 'Expert Trading Education',
    summary:
      'Structured coaching designed to move traders from inconsistent guessing to repeatable synthetic and FX execution.',
    bullets: [
      'Live weekly market breakdown webinars',
      'Beginner-to-advanced risk & structure curriculum',
      'Custom strategy calibration for your account size',
    ],
    ctaLabel: 'Join Mentorship',
  },
  {
    id: 'vps',
    index: '04',
    title: 'VPS Hosting',
    kicker: 'Professional Trading Infrastructure',
    summary:
      'Always-on low-latency Windows server environments built specifically for uninterrupted MetaTrader 5 indicators and automated alerts.',
    bullets: [
      '24/7 uninterrupted MT5 terminal uptime',
      'Access and manage trades from any device',
      'Isolated, low-latency broker routing environment',
    ],
    ctaLabel: 'Configure VPS',
    image: '/src/assets/images/vps_infrastructure_1798635900929.jpg',
    imageAlt: 'High-availability trading VPS server rack infrastructure',
  },
];

export const SIGNAL_SETUPS: SignalSetup[] = [
  {
    id: 'crash-500',
    pair: 'CRASH 500',
    broker: 'Deriv Synthetics',
    direction: 'SELL',
    timeframe: 'M15 · Spike Reaction',
    entry: 3310.5,
    tp1: 3293.0,
    tp2: 3288.0,
    sl: 3326.0,
    rr: '1 : 1.45',
    notes: 'Supply zone rejection aligned with Golden Spike Detector confluence.',
    pointValuePerLot: 1,
  },
  {
    id: 'boom-1000',
    pair: 'BOOM 1000',
    broker: 'Deriv Synthetics',
    direction: 'BUY',
    timeframe: 'M15 · Order Block',
    entry: 12480.25,
    tp1: 12512.0,
    tp2: 12538.5,
    sl: 12462.0,
    rr: '1 : 3.19',
    notes: 'Higher-timeframe demand sweep with bullish spike divergence.',
    pointValuePerLot: 1,
  },
  {
    id: 'vix-75',
    pair: 'VIX 75 (1s)',
    broker: 'Deriv Volatility',
    direction: 'BUY',
    timeframe: 'H1 · Trend Continuation',
    entry: 194210.0,
    tp1: 196150.0,
    tp2: 198400.0,
    sl: 192950.0,
    rr: '1 : 3.33',
    notes: 'Break-and-retest above London session structural high.',
    pointValuePerLot: 0.01,
  },
  {
    id: 'xauusd',
    pair: 'XAUUSD',
    broker: 'Spot Gold · FX',
    direction: 'SELL',
    timeframe: 'H1 · Liquidity Sweep',
    entry: 2642.8,
    tp1: 2631.5,
    tp2: 2620.0,
    sl: 2650.2,
    rr: '1 : 3.08',
    notes: 'NY open session sweep into institutional premium imbalance.',
    pointValuePerLot: 100,
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'vip-signals-monthly',
    category: 'signals',
    name: 'VIP Signals — 30 Days',
    billing: 'Monthly Access',
    priceUsd: 45,
    summary: 'Full access to daily Deriv, Weltrade & Forex setups via @pushsingnals.',
    features: [
      'Entry, Stop Loss, TP1 & TP2 on every trade',
      'Deriv Boom/Crash, VIX & Weltrade Synthetics',
      'Chart markup & post-trade management updates',
    ],
    delivery: 'Instant Telegram Bot Activation',
  },
  {
    id: 'vip-signals-quarterly',
    category: 'signals',
    name: 'VIP Signals — 90 Days',
    billing: 'Quarterly Access',
    priceUsd: 115,
    summary: 'Three full months of institutional-grade signals at 15% savings.',
    features: [
      'Everything in Monthly VIP Signals',
      'Priority Q&A inside the VIP community',
      'Weekly synthetic volatility outlook briefings',
    ],
    delivery: 'Instant Telegram Bot Activation',
    featured: true,
  },
  {
    id: 'golden-spike-detector',
    category: 'indicators',
    name: 'Golden Spike Detector (MT5)',
    billing: 'Lifetime License',
    priceUsd: 140,
    summary: 'Non-repainting spike exhaustion & reversal detector engineered for Deriv Boom & Crash.',
    features: [
      'Real-time visual arrows + mobile MT5 push alerts',
      'Works across M1, M5, and M15 timeframes',
      'Includes installation guide & preset templates',
    ],
    delivery: 'MT5 .ex5 License + Setup Guide',
    featured: true,
  },
  {
    id: 'weltrade-spike-sentinel',
    category: 'indicators',
    name: 'Weltrade Spike Sentinel (MT5)',
    billing: 'Lifetime License',
    priceUsd: 135,
    summary: 'Precision volatility band and spike trigger monitor tailored for Weltrade Synthetics.',
    features: [
      'Calibrated for PainX, GainX, and FlipX indices',
      'Audio & chart alert triggers before momentum shifts',
      'Lifetime updates & 2 MT5 account bindings',
    ],
    delivery: 'MT5 .ex5 License + Setup Guide',
  },
  {
    id: 'mentorship-cohort',
    category: 'mentorship',
    name: '1-on-1 & Live Mentorship',
    billing: '8-Week Program',
    priceUsd: 290,
    summary: 'Comprehensive mastery of synthetic market structure, spike timing, and capital protection.',
    features: [
      'Live weekly Zoom / Telegram coaching sessions',
      'Custom lot-sizing & drawdown recovery blueprint',
      'Includes 60 days of VIP Signals access',
    ],
    delivery: 'Scheduled Onboarding + VIP Channel',
  },
  {
    id: 'trading-vps-pro',
    category: 'vps',
    name: 'Dedicated Trading VPS',
    billing: 'Monthly Hosting',
    priceUsd: 35,
    summary: '24/7 Windows Server environment pre-configured for MetaTrader 5 indicators and EAs.',
    features: [
      '99.95% uptime SLA with automated restarts',
      'Low-latency routing to Deriv & Weltrade servers',
      'Remote desktop access from Windows, Mac, iOS & Android',
    ],
    delivery: 'RDP Credentials Within 2 Hours',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Brokers',
    question: 'Which brokers are supported by SignalPulse signals and indicators?',
    answer:
      'Our synthetic index signals and custom MQL5 indicators are built specifically for Deriv (Boom, Crash, Step Index, Volatility 10–100) and Weltrade (PainX, GainX, FX Vol, SFX). Our Forex and Gold signals work on any regulated MT5 broker.',
  },
  {
    id: 'faq-2',
    category: 'Signals',
    question: 'How are VIP signals delivered and what details are included?',
    answer:
      'Signals are pushed instantaneously through our Telegram desk (@pushsingnals) and optional email alerts. Every alert specifies the instrument, order direction (BUY or SELL), exact entry price, Stop Loss, Take Profit 1, and Take Profit 2.',
  },
  {
    id: 'faq-3',
    category: 'Indicators',
    question: 'Do the Golden Spike Detector and Weltrade Spike Sentinel repaint?',
    answer:
      'No. Once a signal candle closes, arrow markers and detection bands remain fixed on the chart. Visual and audio alerts fire in real time so you can validate setups cleanly on historical and live charts.',
  },
  {
    id: 'faq-4',
    category: 'Signals',
    question: 'Can I test the service before purchasing a VIP subscription?',
    answer:
      'Yes. Join our public Telegram channel (@pushsingnals) to receive free sample signals, chart breakdowns, and community updates at zero cost.',
  },
  {
    id: 'faq-5',
    category: 'Billing & VPS',
    question: 'Why do traders use your Trading VPS hosting?',
    answer:
      'Synthetic indices trade 24 hours a day, 7 days a week. Running MT5 indicators and alert bots on a dedicated VPS keeps your charts active continuously without draining your laptop battery or losing signals during local internet outages.',
  },
  {
    id: 'faq-6',
    category: 'Indicators',
    question: 'What platform do your custom indicators require?',
    answer:
      'Both the Golden Spike Detector and Weltrade Spike Sentinel are compiled for MetaTrader 5 (MT5) desktop. Once installed on your desktop or VPS MT5 terminal, alerts can be forwarded directly to your mobile MT5 app and Telegram.',
  },
  {
    id: 'faq-7',
    category: 'Billing & VPS',
    question: 'How do I activate my order after selecting a plan in the Shop?',
    answer:
      'Add your chosen plan or tool to your order summary and submit your Telegram handle or email. Our admin team responds directly via @pushsingnals or +263 77 822 2492 with payment options and instant onboarding.',
  },
];

export const EXTERNAL_LINKS = {
  derivTelegram: 'https://t.me/pushsingnals',
  weltradeTelegram: 'https://t.me/pushsingnals',
  pipsGeniusBot: 'https://t.me/pushsingnals',
  telegramHandle: '@pushsingnals',
  email: 'support@signalpulse.co',
  phoneDisplay: '+263 77 822 2492',
  phoneHref: 'tel:+263778222492',
};
