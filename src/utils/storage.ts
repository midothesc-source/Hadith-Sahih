import type { FontSize, Language, ReadingTheme } from '../types';

const STORAGE_KEYS = {
  language: 'hadith_sahih_lang',
  theme: 'hadith_sahih_theme',
  fontSize: 'hadith_sahih_font_size',
  favorites: 'hadith_sahih_favorites',
  installDismissed: 'hadith_sahih_install_dismissed',
} as const;

export const ALL_THEMES: readonly ReadingTheme[] = [
  'parchment',
  'daylight',
  'andalusian-olive',
  'sepia-manuscript',
  'desert-sand',
  'emerald-dark',
  'sapphire-twilight',
  'obsidian-gold',
] as const;

export const DARK_THEMES: ReadonlySet<ReadingTheme> = new Set([
  'emerald-dark',
  'sapphire-twilight',
  'obsidian-gold',
]);

export const THEME_META_COLORS: Record<ReadingTheme, string> = {
  parchment: '#065f46',
  daylight: '#065f46',
  'andalusian-olive': '#255a3b',
  'sepia-manuscript': '#7a4318',
  'desert-sand': '#7a3e28',
  'emerald-dark': '#0a1411',
  'sapphire-twilight': '#0b1220',
  'obsidian-gold': '#10100f',
};

const VALID_LANGUAGES: ReadonlySet<Language> = new Set(['ar', 'en']);
const VALID_THEMES: ReadonlySet<ReadingTheme> = new Set(ALL_THEMES);
const VALID_FONT_SIZES: ReadonlySet<FontSize> = new Set(['sm', 'md', 'lg', 'xl']);

export function isDarkTheme(theme: ReadingTheme): boolean {
  return DARK_THEMES.has(theme);
}

function safeGet(key: string): string | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
  } catch {
    return null;
  }
}

function safeSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage quota or private-mode restrictions safely
  }
}

export function loadLanguage(): Language {
  const saved = safeGet(STORAGE_KEYS.language) as Language | null;
  return saved && VALID_LANGUAGES.has(saved) ? saved : 'ar';
}

export function saveLanguage(lang: Language): void {
  safeSet(STORAGE_KEYS.language, lang);
}

export function loadTheme(): ReadingTheme {
  const saved = safeGet(STORAGE_KEYS.theme) as ReadingTheme | null;
  return saved && VALID_THEMES.has(saved) ? saved : 'parchment';
}

export function saveTheme(theme: ReadingTheme): void {
  safeSet(STORAGE_KEYS.theme, theme);
}

export function loadFontSize(): FontSize {
  const saved = safeGet(STORAGE_KEYS.fontSize) as FontSize | null;
  return saved && VALID_FONT_SIZES.has(saved) ? saved : 'md';
}

export function saveFontSize(size: FontSize): void {
  safeSet(STORAGE_KEYS.fontSize, size);
}

export function loadFavorites(): string[] {
  const raw = safeGet(STORAGE_KEYS.favorites);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item): item is string => typeof item === 'string' && item.length <= 40);
  } catch {
    return [];
  }
}

export function saveFavorites(ids: string[]): void {
  safeSet(STORAGE_KEYS.favorites, JSON.stringify(ids));
}

export function loadInstallDismissed(): boolean {
  return safeGet(STORAGE_KEYS.installDismissed) === '1';
}

export function saveInstallDismissed(): void {
  safeSet(STORAGE_KEYS.installDismissed, '1');
}

export function applyDocumentPreferences(lang: Language, theme: ReadingTheme): void {
  if (typeof document === 'undefined') return;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = lang === 'ar' ? 'rtl' : 'ltr';
  html.setAttribute('data-theme', theme);
  html.classList.toggle('dark', isDarkTheme(theme));

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', THEME_META_COLORS[theme]);
  }
}
