import React from 'react';
import { Bookmark, Copy, Share2 } from 'lucide-react';
import type { FontSize, Hadith, Language } from '../types';
import { formatNarratorAttribution } from '../utils/arabicSearch';
import { UI_COPY } from '../utils/i18n';

interface HadithCardProps {
  hadith: Hadith;
  lang: Language;
  fontSize: FontSize;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopy: (hadith: Hadith) => void;
  onShare: (hadith: Hadith) => void;
}

const ARABIC_TEXT_SCALE: Record<FontSize, string> = {
  sm: 'text-xl leading-[2.05]',
  md: 'text-2xl leading-[2.15]',
  lg: 'text-[1.7rem] sm:text-[1.85rem] leading-[2.2]',
  xl: 'text-[1.95rem] sm:text-[2.15rem] leading-[2.25]',
};

const ENGLISH_TEXT_SCALE: Record<FontSize, string> = {
  sm: 'text-sm leading-relaxed',
  md: 'text-[0.975rem] leading-[1.75]',
  lg: 'text-[1.0625rem] leading-[1.8]',
  xl: 'text-lg leading-[1.85]',
};

const BENEFIT_TEXT_SCALE: Record<FontSize, string> = {
  sm: 'text-xs leading-relaxed',
  md: 'text-sm leading-relaxed',
  lg: 'text-[0.95rem] leading-relaxed',
  xl: 'text-base leading-relaxed',
};

export const HadithCard: React.FC<HadithCardProps> = ({
  hadith,
  lang,
  fontSize,
  isFavorite,
  onToggleFavorite,
  onCopy,
  onShare,
}) => {
  const copy = UI_COPY[lang];
  const formattedNum = String(hadith.number).padStart(2, '0');

  return (
    <article
      data-testid="hadith-card"
      data-hadith-id={hadith.id}
      className="rounded-2xl border p-5 sm:p-7"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      {/* Top quiet unboxed metadata & action icons */}
      <div className="flex items-center justify-between gap-3">
        <div
          className="flex min-w-0 items-center gap-2 text-xs font-medium"
          style={{ color: 'var(--text-muted)' }}
        >
          <span className="tabular-nums font-semibold" style={{ color: 'var(--gold)' }}>
            {formattedNum}
          </span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{hadith.category[lang]}</span>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            onClick={() => onToggleFavorite(hadith.id)}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? `${copy.bookmarkRemove} — ${formattedNum}`
                : `${copy.bookmarkAdd} — ${formattedNum}`
            }
            title={isFavorite ? copy.bookmarkRemove : copy.bookmarkAdd}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{
              color: isFavorite ? 'var(--accent)' : 'var(--text-muted)',
              backgroundColor: isFavorite ? 'var(--accent-soft)' : 'transparent',
            }}
          >
            <Bookmark className="h-[18px] w-[18px]" fill={isFavorite ? 'currentColor' : 'none'} />
          </button>

          <button
            type="button"
            onClick={() => onCopy(hadith)}
            aria-label={`${copy.copyAction} — ${formattedNum}`}
            title={copy.copyAction}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Copy className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => onShare(hadith)}
            aria-label={`${copy.shareAction} — ${formattedNum}`}
            title={copy.shareAction}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg cursor-pointer hover:opacity-80"
            style={{ color: 'var(--text-muted)' }}
          >
            <Share2 className="h-[18px] w-[18px]" />
          </button>
        </div>
      </div>

      {/* Original Arabic Hadith Text with Diacritics — Always Prominent at Top */}
      <blockquote
        dir="rtl"
        lang="ar"
        data-testid="hadith-arabic-text"
        className={`font-hadith mt-4 text-right font-normal ${ARABIC_TEXT_SCALE[fontSize]}`}
        style={{ color: 'var(--text-primary)' }}
      >
        «{hadith.arabicText}»
      </blockquote>

      {/* Accurate English Translation — Displayed in English Mode */}
      {lang === 'en' && (
        <p
          dir="ltr"
          lang="en"
          data-testid="hadith-english-text"
          className={`mt-4 border-t pt-4 ${ENGLISH_TEXT_SCALE[fontSize]}`}
          style={{
            borderColor: 'var(--border-hairline)',
            color: 'var(--text-secondary)',
          }}
        >
          “{hadith.englishText}”
        </p>
      )}

      {/* Narrator & Authentic Source (Clean unboxed editorial metadata) */}
      <div
        className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm"
        style={{ color: 'var(--text-muted)' }}
      >
        <span style={{ color: 'var(--text-secondary)' }}>
          {formatNarratorAttribution(hadith.narrator, lang)}
        </span>
        <span aria-hidden="true">·</span>
        <span className="font-medium" style={{ color: 'var(--accent)' }}>
          {hadith.source[lang]}
        </span>
      </div>

      {/* Practical Benefit — Subtle surface tint with hairline all-around border (no thick left bar) */}
      <div
        className="mt-4 rounded-xl border px-4 py-3"
        style={{
          backgroundColor: 'var(--bg-subtle)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <p className="text-xs font-semibold" style={{ color: 'var(--gold)' }}>
          {copy.benefitLabel}
        </p>
        <p
          className={`mt-1 ${BENEFIT_TEXT_SCALE[fontSize]}`}
          style={{ color: 'var(--text-secondary)' }}
        >
          {hadith.benefit[lang]}
        </p>
      </div>
    </article>
  );
};
