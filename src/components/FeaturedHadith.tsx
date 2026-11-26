import React from 'react';
import { Bookmark, Copy, RefreshCw, Share2 } from 'lucide-react';
import type { FontSize, Hadith, Language } from '../types';
import { formatNarratorAttribution } from '../utils/arabicSearch';
import { UI_COPY } from '../utils/i18n';

interface FeaturedHadithProps {
  hadith: Hadith;
  lang: Language;
  fontSize: FontSize;
  isFavorite: boolean;
  onNextFeatured: () => void;
  onToggleFavorite: (id: string) => void;
  onCopy: (hadith: Hadith) => void;
  onShare: (hadith: Hadith) => void;
}

const ARABIC_FEATURED_SIZE: Record<FontSize, string> = {
  sm: 'text-xl sm:text-2xl leading-[2.05]',
  md: 'text-2xl sm:text-[1.75rem] leading-[2.1]',
  lg: 'text-[1.65rem] sm:text-[2rem] leading-[2.15]',
  xl: 'text-[1.85rem] sm:text-[2.25rem] leading-[2.2]',
};

const ENGLISH_FEATURED_SIZE: Record<FontSize, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[0.975rem] leading-[1.75]',
  lg: 'text-base leading-[1.8]',
  xl: 'text-lg leading-[1.8]',
};

export const FeaturedHadith: React.FC<FeaturedHadithProps> = ({
  hadith,
  lang,
  fontSize,
  isFavorite,
  onNextFeatured,
  onToggleFavorite,
  onCopy,
  onShare,
}) => {
  const copy = UI_COPY[lang];

  return (
    <section
      id="featured-hadith"
      aria-label={copy.featuredLabel}
      className="rounded-2xl border px-5 py-6 sm:px-8 sm:py-8"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Top quiet editorial kicker + shuffle action */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex items-center gap-2 text-xs font-medium sm:text-sm"
          style={{ color: 'var(--gold)' }}
        >
          <span>{copy.featuredLabel}</span>
          <span aria-hidden="true" style={{ color: 'var(--text-muted)' }}>
            ·
          </span>
          <span style={{ color: 'var(--text-muted)' }}>{hadith.category[lang]}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onToggleFavorite(hadith.id)}
            aria-label={
              isFavorite
                ? `${copy.bookmarkRemove} (${hadith.number})`
                : `${copy.bookmarkAdd} (${hadith.number})`
            }
            aria-pressed={isFavorite}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{
              color: isFavorite ? 'var(--accent)' : 'var(--text-muted)',
              backgroundColor: isFavorite ? 'var(--accent-soft)' : 'transparent',
            }}
          >
            <Bookmark className="h-4 w-4" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => onCopy(hadith)}
            aria-label={`${copy.copyAction} (${hadith.number})`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Copy className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onShare(hadith)}
            aria-label={`${copy.shareAction} (${hadith.number})`}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Share2 className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onNextFeatured}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer hover:opacity-90"
            style={{
              borderColor: 'var(--border-hairline)',
              backgroundColor: 'var(--bg-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.nextFeatured}</span>
          </button>
        </div>
      </div>

      {/* Classical Arabic Hadith Matn (always prominently displayed at top) */}
      <blockquote
        dir="rtl"
        lang="ar"
        className={`font-hadith mt-5 text-right font-normal ${ARABIC_FEATURED_SIZE[fontSize]}`}
        style={{ color: 'var(--text-primary)' }}
      >
        «{hadith.arabicText}»
      </blockquote>

      {/* English translation in English mode */}
      {lang === 'en' && (
        <p
          dir="ltr"
          lang="en"
          className={`mt-4 border-t pt-4 ${ENGLISH_FEATURED_SIZE[fontSize]}`}
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-secondary)',
          }}
        >
          “{hadith.englishText}”
        </p>
      )}

      {/* Unboxed editorial attribution */}
      <div
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t pt-4 text-xs sm:text-sm"
        style={{
          borderColor: 'var(--border-hairline)',
          color: 'var(--text-muted)',
        }}
      >
        <span style={{ color: 'var(--text-secondary)' }}>
          {formatNarratorAttribution(hadith.narrator, lang)}
        </span>
        <span aria-hidden="true">·</span>
        <span style={{ color: 'var(--accent)' }} className="font-medium">
          {hadith.source[lang]}
        </span>
      </div>
    </section>
  );
};
