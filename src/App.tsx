import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Bookmark, Search, SlidersHorizontal, WifiOff, X } from 'lucide-react';
import { CATEGORIES, HADITHS } from './data/hadiths';
import type { FontSize, Hadith, Language, ReadingTheme } from './types';
import {
  MAX_SEARCH_LENGTH,
  countByCategory,
  filterHadiths,
  formatHadithForCopy,
  getDailyHadithIndex,
  sanitizeSearchQuery,
} from './utils/arabicSearch';
import { UI_COPY } from './utils/i18n';
import {
  applyDocumentPreferences,
  loadFavorites,
  loadFontSize,
  loadLanguage,
  loadTheme,
  saveFavorites,
  saveFontSize,
  saveLanguage,
  saveTheme,
} from './utils/storage';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { Header } from './components/Header';
import { FeaturedHadith } from './components/FeaturedHadith';
import { ChapterSidebar } from './components/ChapterSidebar';
import { ReadingControls } from './components/ReadingControls';
import { HadithCard } from './components/HadithCard';
import { InstallBanner } from './components/InstallBanner';
import { Toast } from './components/Toast';

export default function App() {
  const [lang, setLang] = useState<Language>(() => loadLanguage());
  const [theme, setTheme] = useState<ReadingTheme>(() => loadTheme());
  const [fontSize, setFontSize] = useState<FontSize>(() => loadFontSize());
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => loadFavorites());

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favoritesOnly, setFavoritesOnly] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [featuredIndex, setFeaturedIndex] = useState<number>(() =>
    getDailyHadithIndex(HADITHS.length)
  );
  const [mobileSettingsOpen, setMobileSettingsOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const isOnline = useOnlineStatus();
  const copy = UI_COPY[lang];

  // Sync HTML lang, dir, theme attribute, and dark class immediately
  useEffect(() => {
    applyDocumentPreferences(lang, theme);
  }, [lang, theme]);

  // Clean up toast timer on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleLanguageChange = useCallback((nextLang: Language) => {
    setLang(nextLang);
    saveLanguage(nextLang);
    setToastMessage(null);
  }, []);

  const handleThemeChange = useCallback((nextTheme: ReadingTheme) => {
    setTheme(nextTheme);
    saveTheme(nextTheme);
  }, []);

  const handleFontSizeChange = useCallback((nextSize: FontSize) => {
    setFontSize(nextSize);
    saveFontSize(nextSize);
  }, []);

  const favoriteSet = useMemo(() => new Set(favoriteIds), [favoriteIds]);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      setFavoriteIds((prev) => {
        const exists = prev.includes(id);
        const updated = exists ? prev.filter((item) => item !== id) : [...prev, id];
        saveFavorites(updated);
        showToast(exists ? copy.bookmarkRemovedToast : copy.bookmarkAddedToast);
        return updated;
      });
    },
    [copy.bookmarkAddedToast, copy.bookmarkRemovedToast, showToast]
  );

  const copyTextToClipboard = useCallback(async (text: string): Promise<boolean> => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // Fallback below
    }

    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);
      return succeeded;
    } catch {
      return false;
    }
  }, []);

  const handleCopyHadith = useCallback(
    async (hadith: Hadith) => {
      const formatted = formatHadithForCopy(hadith, lang);
      const ok = await copyTextToClipboard(formatted);
      showToast(ok ? copy.copiedToast : copy.copyErrorToast);
    },
    [copy.copiedToast, copy.copyErrorToast, copyTextToClipboard, lang, showToast]
  );

  const handleShareHadith = useCallback(
    async (hadith: Hadith) => {
      const formatted = formatHadithForCopy(hadith, lang);
      if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
        try {
          await navigator.share({
            title: copy.brandTitle,
            text: formatted,
          });
          showToast(copy.sharedToast);
          return;
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') {
            return;
          }
          // Fall through to clipboard fallback
        }
      }

      const ok = await copyTextToClipboard(formatted);
      showToast(ok ? copy.copiedToast : copy.copyErrorToast);
    },
    [
      copy.brandTitle,
      copy.copiedToast,
      copy.copyErrorToast,
      copy.sharedToast,
      copyTextToClipboard,
      lang,
      showToast,
    ]
  );

  const handleSelectCategory = useCallback((categoryId: string) => {
    setSelectedCategory(categoryId);
    setFavoritesOnly(false);
  }, []);

  const handleResetFilters = useCallback(() => {
    setSelectedCategory('all');
    setFavoritesOnly(false);
    setSearchQuery('');
  }, []);

  const handleNextFeatured = useCallback(() => {
    setFeaturedIndex((prev) => (prev + 1) % HADITHS.length);
  }, []);

  const handleJumpToFeatured = useCallback(() => {
    const el = document.getElementById('featured-hadith');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const categoryCounts = useMemo(() => countByCategory(HADITHS), []);

  const filteredHadiths = useMemo(
    () =>
      filterHadiths(HADITHS, {
        categoryId: selectedCategory,
        favoritesOnly,
        favoriteIds: favoriteSet,
        query: searchQuery,
      }),
    [selectedCategory, favoritesOnly, favoriteSet, searchQuery]
  );

  const featuredHadith = HADITHS[featuredIndex] ?? HADITHS[0];
  const hasActiveFilters =
    selectedCategory !== 'all' || favoritesOnly || searchQuery.trim().length > 0;

  return (
    <div
      className="min-h-dvh flex flex-col"
      style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}
    >
      <Header
        lang={lang}
        onToggleLanguage={handleLanguageChange}
        favoritesOnly={favoritesOnly}
        favoritesCount={favoriteIds.length}
        onSelectCollection={() => {
          setFavoritesOnly(false);
          setSelectedCategory('all');
        }}
        onSelectFavorites={() => setFavoritesOnly(true)}
        onJumpToFeatured={handleJumpToFeatured}
      />

      {/* Offline Notification Banner */}
      {!isOnline && (
        <div
          role="status"
          className="border-b px-4 py-2 text-center text-xs font-medium"
          style={{
            backgroundColor: 'var(--accent-soft)',
            borderColor: 'var(--border-hairline)',
            color: 'var(--accent)',
          }}
        >
          <span className="inline-flex items-center gap-2">
            <WifiOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{copy.offlineBanner}</span>
          </span>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-9">
        {/* Cross-platform PWA Install Banner (Chromium prompt / iOS guide) */}
        <InstallBanner lang={lang} />

        {/* Calm Editorial Intro & Featured Reflection */}
        <div className="mb-6 sm:mb-8">
          <div className="mb-4">
            <h1
              className="font-editorial text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ color: 'var(--text-primary)', textWrap: 'balance' }}
            >
              {copy.heroTitle}
            </h1>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
              {copy.brandSubtitle}
            </p>
          </div>

          <FeaturedHadith
            hadith={featuredHadith}
            lang={lang}
            fontSize={fontSize}
            isFavorite={favoriteSet.has(featuredHadith.id)}
            onNextFeatured={handleNextFeatured}
            onToggleFavorite={handleToggleFavorite}
            onCopy={(h) => {
              void handleCopyHadith(h);
            }}
            onShare={(h) => {
              void handleShareHadith(h);
            }}
          />
        </div>

        {/* Desktop 2-Column Editorial Archive Grid */}
        <div className="lg:grid lg:grid-cols-[296px_minmax(0,1fr)] lg:gap-8">
          {/* Desktop Chapter Index & Reading Settings Rail */}
          <ChapterSidebar
            lang={lang}
            categories={CATEGORIES}
            categoryCounts={categoryCounts}
            selectedCategory={selectedCategory}
            favoritesOnly={favoritesOnly}
            favoritesCount={favoriteIds.length}
            theme={theme}
            fontSize={fontSize}
            onSelectCategory={handleSelectCategory}
            onToggleFavoritesOnly={() => setFavoritesOnly((prev) => !prev)}
            onChangeTheme={handleThemeChange}
            onChangeFontSize={handleFontSizeChange}
          />

          {/* Main Reading Stream */}
          <div className="min-w-0">
            {/* Search & Mobile Reading Preferences Toolbar */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <label htmlFor="hadith-search-input" className="sr-only">
                    {copy.searchAriaLabel}
                  </label>
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 start-3.5"
                    style={{ color: 'var(--text-muted)' }}
                  />
                  <input
                    id="hadith-search-input"
                    type="search"
                    value={searchQuery}
                    maxLength={MAX_SEARCH_LENGTH}
                    onChange={(e) => setSearchQuery(sanitizeSearchQuery(e.target.value))}
                    placeholder={copy.searchPlaceholder}
                    className="min-h-[44px] w-full rounded-xl border py-2.5 ps-10 pe-10 text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hairline)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {searchQuery.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={copy.clearSearch}
                      className="absolute top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-lg end-1.5 cursor-pointer"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <X className="h-4 w-4" />
                    </button>
                  )}
                </div>

                {/* Mobile & Tablet Reading Settings Toggle */}
                <button
                  type="button"
                  onClick={() => setMobileSettingsOpen((prev) => !prev)}
                  aria-expanded={mobileSettingsOpen}
                  aria-label={copy.readingSettings}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium whitespace-nowrap cursor-pointer lg:hidden"
                  style={{
                    backgroundColor: mobileSettingsOpen
                      ? 'var(--accent-soft)'
                      : 'var(--bg-surface)',
                    borderColor: mobileSettingsOpen
                      ? 'var(--accent)'
                      : 'var(--border-hairline)',
                    color: mobileSettingsOpen ? 'var(--accent)' : 'var(--text-primary)',
                  }}
                >
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">{copy.readingSettings}</span>
                </button>
              </div>

              {/* Collapsible Mobile Reading Controls */}
              {mobileSettingsOpen && (
                <div className="lg:hidden">
                  <ReadingControls
                    lang={lang}
                    theme={theme}
                    fontSize={fontSize}
                    onChangeTheme={handleThemeChange}
                    onChangeFontSize={handleFontSizeChange}
                  />
                </div>
              )}

              {/* Mobile & Tablet Category Filter Tabs + Favorites Toggle */}
              <div
                role="region"
                aria-label={copy.chaptersHeading}
                className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:hidden"
              >
                <button
                  type="button"
                  onClick={() => handleSelectCategory('all')}
                  aria-pressed={!favoritesOnly && selectedCategory === 'all'}
                  className="min-h-[40px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
                  style={
                    !favoritesOnly && selectedCategory === 'all'
                      ? {
                          backgroundColor: 'var(--accent)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }
                      : {
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  {copy.allCategories}
                </button>

                <button
                  type="button"
                  onClick={() => setFavoritesOnly((prev) => !prev)}
                  aria-pressed={favoritesOnly}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer tabular-nums"
                  style={
                    favoritesOnly
                      ? {
                          backgroundColor: 'var(--accent)',
                          borderColor: 'var(--accent)',
                          color: 'var(--accent-contrast)',
                        }
                      : {
                          backgroundColor: 'var(--bg-surface)',
                          borderColor: 'var(--border-hairline)',
                          color: 'var(--text-secondary)',
                        }
                  }
                >
                  <Bookmark
                    className="h-3.5 w-3.5"
                    fill={favoritesOnly ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>
                    {copy.favoritesOnly}
                    {favoriteIds.length > 0 ? ` (${favoriteIds.length})` : ''}
                  </span>
                </button>

                {CATEGORIES.map((cat) => {
                  const active = !favoritesOnly && selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleSelectCategory(cat.id)}
                      aria-pressed={active}
                      className="min-h-[40px] shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer"
                      style={
                        active
                          ? {
                              backgroundColor: 'var(--accent)',
                              borderColor: 'var(--accent)',
                              color: 'var(--accent-contrast)',
                            }
                          : {
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-hairline)',
                              color: 'var(--text-secondary)',
                            }
                      }
                    >
                      {cat.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Quiet Results Count & Reset Link */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
                <p className="tabular-nums" style={{ color: 'var(--text-muted)' }}>
                  {copy.resultsCount(filteredHadiths.length, HADITHS.length)}
                </p>

                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="font-medium underline underline-offset-4 cursor-pointer hover:opacity-80"
                    style={{ color: 'var(--accent)' }}
                  >
                    {copy.resetFilters}
                  </button>
                )}
              </div>
            </div>

            {/* Hadith Cards List or Empty State */}
            <div className="mt-5 space-y-5">
              {filteredHadiths.length > 0 ? (
                filteredHadiths.map((hadith) => (
                  <HadithCard
                    key={hadith.id}
                    hadith={hadith}
                    lang={lang}
                    fontSize={fontSize}
                    isFavorite={favoriteSet.has(hadith.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onCopy={(item) => {
                      void handleCopyHadith(item);
                    }}
                    onShare={(item) => {
                      void handleShareHadith(item);
                    }}
                  />
                ))
              ) : (
                <div
                  className="rounded-2xl border px-6 py-12 text-center"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-hairline)',
                  }}
                >
                  <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                    {favoritesOnly && searchQuery.trim().length === 0
                      ? copy.emptyFavoritesTitle
                      : copy.emptySearchTitle}
                  </p>
                  <p
                    className="mx-auto mt-2 max-w-md text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {favoritesOnly && searchQuery.trim().length === 0
                      ? copy.emptyFavoritesDescription
                      : copy.emptySearchDescription}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="mt-5 inline-flex min-h-[42px] items-center justify-center rounded-xl px-5 py-2 text-sm font-medium cursor-pointer"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--accent-contrast)',
                    }}
                  >
                    {copy.resetFilters}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Editorial Footer */}
      <footer
        className="mt-12 border-t py-7"
        style={{ borderColor: 'var(--border-hairline)' }}
      >
        <div
          className="mx-auto flex max-w-6xl flex-col gap-1.5 px-4 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6"
          style={{ color: 'var(--text-muted)' }}
        >
          <p>{copy.footerNote}</p>
          <p>{copy.offlineReadyNote}</p>
        </div>
      </footer>

      <Toast message={toastMessage} />
    </div>
  );
}
