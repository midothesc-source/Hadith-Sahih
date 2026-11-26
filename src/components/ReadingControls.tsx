import React from 'react';
import type { FontSize, Language, ReadingTheme } from '../types';
import { UI_COPY } from '../utils/i18n';

interface ReadingControlsProps {
  lang: Language;
  theme: ReadingTheme;
  fontSize: FontSize;
  onChangeTheme: (theme: ReadingTheme) => void;
  onChangeFontSize: (size: FontSize) => void;
}

const THEME_SWATCHES: Record<ReadingTheme, { bg: string; border: string; accent: string }> = {
  parchment: { bg: '#f6f1e7', border: '#c9bfae', accent: '#065f46' },
  daylight: { bg: '#ffffff', border: '#d4dad7', accent: '#065f46' },
  'andalusian-olive': { bg: '#eef2ec', border: '#b8c5b4', accent: '#255a3b' },
  'sepia-manuscript': { bg: '#efe3cc', border: '#c7b08a', accent: '#7a4318' },
  'desert-sand': { bg: '#f4ebe4', border: '#cfb9a8', accent: '#7a3e28' },
  'emerald-dark': { bg: '#0a1411', border: '#2a463c', accent: '#34d399' },
  'sapphire-twilight': { bg: '#0b1220', border: '#2c3e5e', accent: '#60a5fa' },
  'obsidian-gold': { bg: '#10100f', border: '#463f33', accent: '#e0b964' },
};

const THEME_ORDER: ReadingTheme[] = [
  'parchment',
  'daylight',
  'andalusian-olive',
  'sepia-manuscript',
  'desert-sand',
  'emerald-dark',
  'sapphire-twilight',
  'obsidian-gold',
];
const FONT_SIZE_ORDER: FontSize[] = ['sm', 'md', 'lg', 'xl'];

export const ReadingControls: React.FC<ReadingControlsProps> = ({
  lang,
  theme,
  fontSize,
  onChangeTheme,
  onChangeFontSize,
}) => {
  const copy = UI_COPY[lang];

  return (
    <section
      aria-label={copy.readingSettings}
      className="rounded-xl border p-4"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-hairline)',
      }}
    >
      <h2
        className="text-xs font-semibold"
        style={{ color: 'var(--text-muted)' }}
      >
        {copy.readingSettings}
      </h2>

      {/* Reading Theme Selector (8 themes in compact 2-column grid) */}
      <div className="mt-3">
        <p className="mb-2 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
          {copy.themeLabel}
        </p>
        <div className="grid grid-cols-2 gap-1.5">
          {THEME_ORDER.map((item) => {
            const active = theme === item;
            const swatch = THEME_SWATCHES[item];
            return (
              <button
                key={item}
                type="button"
                onClick={() => onChangeTheme(item)}
                aria-pressed={active}
                className="flex min-h-[40px] items-center gap-2 rounded-lg border px-2 py-1.5 text-[11px] font-medium whitespace-nowrap cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  borderColor: active ? 'var(--accent)' : 'var(--border-hairline)',
                  color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="h-3.5 w-3.5 shrink-0 rounded-full border"
                  style={{
                    backgroundColor: swatch.bg,
                    borderColor: swatch.border,
                    boxShadow: active ? `inset 0 0 0 3px ${swatch.accent}` : 'none',
                  }}
                />
                <span className="truncate">{copy.themes[item]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Font Size Selector */}
      <div className="mt-4 border-t pt-4" style={{ borderColor: 'var(--border-hairline)' }}>
        <p className="mb-2 text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
          {copy.fontSizeLabel}
        </p>
        <div
          role="group"
          aria-label={copy.fontSizeLabel}
          className="grid grid-cols-4 gap-1 rounded-lg p-1"
          style={{ backgroundColor: 'var(--bg-subtle)' }}
        >
          {FONT_SIZE_ORDER.map((size) => {
            const active = fontSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => onChangeFontSize(size)}
                aria-pressed={active}
                aria-label={`${copy.fontSizeLabel}: ${copy.fontSizes[size].label}`}
                title={copy.fontSizes[size].label}
                className="min-h-[36px] rounded-md px-2 py-1.5 text-xs font-semibold whitespace-nowrap cursor-pointer"
                style={
                  active
                    ? {
                        backgroundColor: 'var(--bg-elevated)',
                        color: 'var(--accent)',
                        boxShadow: '0 1px 2px rgba(0, 0, 0, 0.08)',
                      }
                    : { color: 'var(--text-secondary)' }
                }
              >
                {copy.fontSizes[size].short}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
