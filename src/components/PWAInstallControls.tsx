import { useState } from 'react';
import { Download, Share, Smartphone, WifiOff, X } from 'lucide-react';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'inline' | 'floating';
}

export function PWAInstallButton({ variant = 'inline' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (variant === 'floating') {
    if (dismissed || (!isInstallable && !isIOS)) {
      return null;
    }

    return (
      <>
        <div className="fixed bottom-5 left-5 z-30 flex items-center gap-2 rounded-lg border border-slate-200 bg-white/95 p-1.5 shadow-lg backdrop-blur-md dark:border-white/15 dark:bg-[#11151E]/95">
          <button
            type="button"
            onClick={isInstallable ? install : () => setShowIOSGuide(true)}
            className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-3.5 py-2 text-xs font-semibold text-[#090B10] transition-colors hover:bg-amber-400 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{isInstallable ? 'Install SignalPulse' : 'Install on iOS'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            aria-label="Dismiss install prompt"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/5 dark:hover:text-white cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>

        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:text-slate-950 dark:border-white/15 dark:bg-[#11151E] dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
      >
        <Download className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-amber-500 hover:text-slate-950 dark:border-white/15 dark:bg-[#11151E] dark:text-slate-200 dark:hover:border-amber-400 dark:hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Smartphone className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
          <span>Install on iOS</span>
        </button>

        {showIOSGuide && <IOSInstallModal onClose={() => setShowIOSGuide(false)} />}
      </>
    );
  }

  return null;
}

function IOSInstallModal({ onClose }: { onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Install SignalPulse on iPhone or iPad"
    >
      <div className="w-full max-w-sm rounded-lg border border-slate-200 bg-white p-6 shadow-xl dark:border-white/15 dark:bg-[#11151E]">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Install SignalPulse on iOS
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close instructions"
            className="rounded p-1 text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <ol className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
          <li className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
              1.
            </span>
            <span>
              Tap the <strong className="text-slate-900 dark:text-white">Share</strong> icon{' '}
              <Share className="inline h-3.5 w-3.5" /> in Safari.
            </span>
          </li>
          <li className="flex items-center gap-2">
            <span className="font-mono text-xs font-semibold text-amber-600 dark:text-amber-400">
              2.
            </span>
            <span>
              Scroll down and tap{' '}
              <strong className="text-slate-900 dark:text-white">Add to Home Screen</strong>.
            </span>
          </li>
        </ol>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 w-full rounded-md bg-amber-500 py-2.5 text-sm font-semibold text-[#090B10] hover:bg-amber-400 cursor-pointer"
        >
          Got It
        </button>
      </div>
    </div>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed top-20 left-1/2 z-50 -translate-x-1/2 inline-flex items-center gap-2 rounded-md border border-amber-500/40 bg-amber-500 px-3.5 py-2 text-xs font-semibold text-[#090B10] shadow-lg whitespace-nowrap"
    >
      <WifiOff className="h-3.5 w-3.5 shrink-0" />
      <span>Offline Mode — Viewing cached SignalPulse data</span>
    </div>
  );
}
