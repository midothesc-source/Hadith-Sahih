import React from 'react';
import { Bookmark } from 'lucide-react';
import type { CategoryDefinition, FontSize, Language, ReadingTheme } from '../types';
import { UI_COPY } from '../utils/i18n';
import { ReadingControls } from './ReadingControls';

interface ChapterSidebarProps {
  lang: Language;
  categories: readonly CategoryDefinition[];
  categoryCounts: Record<string, number>;
  selectedCategory: string;
  favoritesOnly: boolean;
  favoritesCount: number;
  theme: ReadingTheme;
  fontSize: FontSize;
  onSelectCategory: (categoryId: string) => void;
  onToggleFavoritesOnly: () => void;
  onChangeTheme: (theme: ReadingTheme) => void;
  onChangeFontSize: (size: FontSize) => void;
}

export const ChapterSidebar: React.FC<ChapterSidebarProps> = ({
  lang,
  categories,
  categoryCounts,
  selectedCategory,
  favoritesOnly,
  favoritesCount,
  theme,
  fontSize,
  onSelectCategory,
  onToggleFavoritesOnly,
  onChangeTheme,
  onChangeFontSize,
}) => {
  const copy = UI_COPY[lang];

  return (
    <aside
      aria-label={copy.chaptersHeading}
      className="hidden lg:block lg:sticky lg:top-24 lg:self-start space-y-5"
    >
      {/* Chapters Index */}
      <nav
        aria-label={copy.chaptersHeading}
        className="rounded-xl border p-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-hairline)',
        }}
      >
        <h2 className="text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>
          {copy.chaptersHeading}
        </h2>

        <div className="mt-3 space-y-1">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            aria-pressed={!favoritesOnly && selectedCategory === 'all'}
            className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-sm font-medium cursor-pointer"
            style={{
              backgroundColor:
                !favoritesOnly && selectedCategory === 'all'
                  ? 'var(--accent-soft)'
                  : 'transparent',
              color:
                !favoritesOnly && selectedCategory === 'all'
                  ? 'var(--accent)'
                  : 'var(--text-primary)',
            }}
          >
            <span className="truncate">{copy.allCategories}</span>
            <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {categoryCounts.all ?? 0}
            </span>
          </button>

          {categories.map((cat) => {
            const active = !favoritesOnly && selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                aria-pressed={active}
                className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-start text-sm cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--text-secondary)',
                  fontWeight: active ? 600 : 400,
                }}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className="shrink-0 text-xs tabular-nums"
                    style={{ color: active ? 'var(--accent)' : 'var(--text-muted)' }}
                  >
                    {cat.index}.
                  </span>
                  <span className="truncate">{cat.label[lang]}</span>
                </span>
                <span className="shrink-0 text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {categoryCounts[cat.id] ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 border-t pt-3" style={{ borderColor: 'var(--border-hairline)' }}>
          <button
            type="button"
            onClick={onToggleFavoritesOnly}
            aria-pressed={favoritesOnly}
            className="flex min-h-[40px] w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium cursor-pointer"
            style={{
              backgroundColor: favoritesOnly ? 'var(--accent-soft)' : 'transparent',
              color: favoritesOnly ? 'var(--accent)' : 'var(--text-primary)',
            }}
          >
            <span className="flex items-center gap-2">
              <Bookmark
                className="h-4 w-4 shrink-0"
                fill={favoritesOnly ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{copy.favoritesOnly}</span>
            </span>
            <span className="text-xs tabular-nums" style={{ color: 'var(--text-muted)' }}>
              {favoritesCount}
            </span>
          </button>
        </div>
      </nav>

      {/* Reading Theme & Font Size */}
      <ReadingControls
        lang={lang}
        theme={theme}
        fontSize={fontSize}
        onChangeTheme={onChangeTheme}
        onChangeFontSize={onChangeFontSize}
      />
    </aside>
  );
};
