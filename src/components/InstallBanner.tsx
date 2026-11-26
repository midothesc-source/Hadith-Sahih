import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import type { Language } from '../types';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { UI_COPY } from '../utils/i18n';
import { loadInstallDismissed, saveInstallDismissed } from '../utils/storage';

interface InstallBannerProps {
  lang: Language;
}

export const InstallBanner: React.FC<InstallBannerProps> = ({ lang }) => {
  const { isInstallable, isInstalled, isIOS, triggerInstall } = usePWAInstall();
  const [dismissed, setDismissed] = useState<boolean>(() => loadInstallDismissed());
  const [showIOSModal, setShowIOSModal] = useState<boolean>(false);

  const copy = UI_COPY[lang];

  if (isInstalled || dismissed) {
    return null;
  }

  if (!isInstallable && !isIOS) {
    return null;
  }

  const handleDismiss = () => {
    setDismissed(true);
    saveInstallDismissed();
  };

  return (
    <>
      <aside
        aria-label={copy.installBannerTitle}
        className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border px-4 py-3.5 sm:px-5"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
      >
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
            {copy.installBannerTitle}
          </p>
          <p className="mt-0.5 text-xs" style={{ color: 'var(--text-secondary)' }}>
            {copy.installBannerSubtitle}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isInstallable ? (
            <button
              type="button"
              onClick={() => {
                void triggerInstall();
              }}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{copy.installApp}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setShowIOSModal(true)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              <Share className="h-4 w-4" aria-hidden="true" />
              <span>{copy.installIOSButton}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDismiss}
            aria-label={copy.dismiss}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {showIOSModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ios-install-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowIOSModal(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border p-6"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-hairline)',
              color: 'var(--text-primary)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <h3 id="ios-install-title" className="text-base font-semibold">
                {copy.installIOSModalTitle}
              </h3>
              <button
                type="button"
                onClick={() => setShowIOSModal(false)}
                aria-label={copy.close}
                className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ol
              className="mt-4 space-y-3 text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              <li className="flex gap-3">
                <span className="font-semibold tabular-nums" style={{ color: 'var(--accent)' }}>
                  1.
                </span>
                <span>{copy.installIOSStep1}</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold tabular-nums" style={{ color: 'var(--accent)' }}>
                  2.
                </span>
                <span>{copy.installIOSStep2}</span>
              </li>
              <li className="flex gap-3">
                <span className="font-semibold tabular-nums" style={{ color: 'var(--accent)' }}>
                  3.
                </span>
                <span>{copy.installIOSStep3}</span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => setShowIOSModal(false)}
              className="mt-6 min-h-[44px] w-full rounded-xl px-4 py-2.5 text-sm font-semibold cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: 'var(--accent-contrast)',
              }}
            >
              {copy.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
