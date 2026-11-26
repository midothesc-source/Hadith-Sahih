import React from 'react';
import type { Language } from '../types';
import { UI_COPY } from '../utils/i18n';

interface HeaderProps {
  lang: Language;
  onToggleLanguage: (lang: Language) => void;
  favoritesOnly: boolean;
  favoritesCount: number;
  onSelectCollection: () => void;
  onSelectFavorites: () => void;
  onJumpToFeatured: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  onToggleLanguage,
  favoritesOnly,
  favoritesCount,
  onSelectCollection,
  onSelectFavorites,
  onJumpToFeatured,
}) => {
  const copy = UI_COPY[lang];

  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'var(--bg-header)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={onSelectCollection}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg py-1.5 text-start focus-visible:outline-2"
          style={{ color: 'var(--text-primary)' }}
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0"
            fill="none"
          >
            <rect
              x="2"
              y="2"
              width="32"
              height="32"
              rx="8"
              fill="#065f46"
            />
            <rect
              x="10.5"
              y="10.5"
              width="15"
              height="15"
              rx="1.5"
              stroke="#e5c882"
              strokeWidth="1.5"
            />
            <rect
              x="10.5"
              y="10.5"
              width="15"
              height="15"
              rx="1.5"
              transform="rotate(45 18 18)"
              stroke="#e5c882"
              strokeWidth="1.5"
            />
            <circle cx="18" cy="18" r="3" fill="#f6f1e7" />
          </svg>
          <span className="font-editorial text-xl font-bold tracking-tight sm:text-2xl">
            {copy.brandTitle}
          </span>
        </button>

        {/* Zone 2: Concise single-line editorial nav links */}
        <nav
          aria-label={lang === 'ar' ? 'التنقل الرئيسي' : 'Primary navigation'}
          className="hidden items-center gap-7 md:flex"
        >
          <button
            type="button"
            onClick={onSelectCollection}
            className="relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer"
            style={{
              color: !favoritesOnly ? 'var(--accent)' : 'var(--text-secondary)',
            }}
          >
            {copy.navAll}
            {!favoritesOnly && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={onSelectFavorites}
            className="relative py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
            style={{
              color: favoritesOnly ? 'var(--accent)' : 'var(--text-secondary)',
            }}
          >
            {copy.navFavorites}
            {favoritesCount > 0 ? ` (${favoritesCount})` : ''}
            {favoritesOnly && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-0.5 rounded-full"
                style={{ backgroundColor: 'var(--accent)' }}
              />
            )}
          </button>

          <button
            type="button"
            onClick={onJumpToFeatured}
            className="py-2 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-secondary)' }}
          >
            {copy.navFeatured}
          </button>
        </nav>

        {/* Zone 3: Prominent bilingual language toggle pill (عربي | EN) */}
        <div
          role="group"
          aria-label={copy.switchLanguageAria}
          className="flex shrink-0 items-center rounded-full border p-0.5"
          style={{
            backgroundColor: 'var(--bg-subtle)',
            borderColor: 'var(--border-hairline)',
          }}
        >
          <button
            type="button"
            onClick={() => onToggleLanguage('ar')}
            aria-pressed={lang === 'ar'}
            className="min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:text-sm"
            style={
              lang === 'ar'
                ? {
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }
                : { color: 'var(--text-secondary)' }
            }
          >
            عربي
          </button>
          <button
            type="button"
            onClick={() => onToggleLanguage('en')}
            aria-pressed={lang === 'en'}
            className="min-h-[36px] rounded-full px-3.5 py-1 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer sm:px-4 sm:text-sm"
            style={
              lang === 'en'
                ? {
                    backgroundColor: 'var(--accent)',
                    color: 'var(--accent-contrast)',
                  }
                : { color: 'var(--text-secondary)' }
            }
          >
            EN
          </button>
        </div>
      </div>
    </header>
  );
};
