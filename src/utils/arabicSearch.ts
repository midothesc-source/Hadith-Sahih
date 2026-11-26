import type { Hadith, Language } from '../types';

export const MAX_SEARCH_LENGTH = 120;

const ARABIC_DIACRITICS_REGEX = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g;
const CONTROL_CHARS_REGEX = /[\u0000-\u001F\u007F]/g;

/**
 * Normalizes Arabic text for forgiving, diacritic-insensitive search:
 * - Removes tashkeel (diacritics) and tatweel
 * - Unifies Alef variants (أ، إ، آ، ٱ -> ا)
 * - Unifies Taa Marbuta (ة -> ه)
 * - Unifies Alef Maksura (ى -> ي)
 * - Unifies Hamza carriers (ؤ -> و، ئ -> ي)
 * - Lowercases Latin characters and collapses whitespace
 */
export function normalizeArabic(input: string): string {
  if (!input) return '';
  return input
    .replace(ARABIC_DIACRITICS_REGEX, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Sanitizes and bounds user search input safely (strips control characters, caps length).
 */
export function sanitizeSearchQuery(raw: string, maxLength: number = MAX_SEARCH_LENGTH): string {
  if (typeof raw !== 'string') return '';
  return raw.replace(CONTROL_CHARS_REGEX, '').slice(0, maxLength);
}

export interface FilterOptions {
  categoryId: string;
  favoritesOnly: boolean;
  favoriteIds: ReadonlySet<string>;
  query: string;
}

/**
 * Filters Hadith entries by category, favorites toggle, and bilingual search query.
 */
export function filterHadiths(hadiths: readonly Hadith[], options: FilterOptions): Hadith[] {
  const { categoryId, favoritesOnly, favoriteIds, query } = options;
  const normalizedQuery = normalizeArabic(sanitizeSearchQuery(query));
  const queryTokens = normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : [];

  return hadiths.filter((hadith) => {
    if (categoryId !== 'all' && hadith.categoryId !== categoryId) {
      return false;
    }

    if (favoritesOnly && !favoriteIds.has(hadith.id)) {
      return false;
    }

    if (queryTokens.length === 0) {
      return true;
    }

    const haystack = normalizeArabic(
      [
        hadith.arabicText,
        hadith.englishText,
        hadith.narrator.ar,
        hadith.narrator.en,
        hadith.source.ar,
        hadith.source.en,
        hadith.category.ar,
        hadith.category.en,
        hadith.benefit.ar,
        hadith.benefit.en,
      ].join(' ')
    );

    return queryTokens.every((token) => haystack.includes(token));
  });
}

/**
 * Counts how many hadiths belong to each category.
 */
export function countByCategory(hadiths: readonly Hadith[]): Record<string, number> {
  const counts: Record<string, number> = { all: hadiths.length };
  for (const hadith of hadiths) {
    counts[hadith.categoryId] = (counts[hadith.categoryId] ?? 0) + 1;
  }
  return counts;
}

/**
 * Formats narrator attribution with proper classical Arabic genitive case
 * (e.g. "أبو هريرة" -> "عن أبي هريرة") and natural English phrasing.
 */
export function formatNarratorAttribution(
  narrator: { ar: string; en: string },
  lang: Language
): string {
  if (lang === 'en') {
    return `Narrated by ${narrator.en}`;
  }
  const arName = narrator.ar.trim();
  if (arName.startsWith('أبو ')) {
    return `عن أبي ${arName.slice(4)}`;
  }
  return `عن ${arName}`;
}

/**
 * Formats a Hadith cleanly for clipboard copy or Web Share API.
 * In English mode, always preserves the original Arabic matn at the top alongside the English translation.
 */
export function formatHadithForCopy(hadith: Hadith, lang: Language): string {
  if (lang === 'ar') {
    return [
      `«${hadith.arabicText}»`,
      '',
      `الراوي: ${formatNarratorAttribution(hadith.narrator, 'ar')}`,
      `المصدر: ${hadith.source.ar}`,
      `الفائدة: ${hadith.benefit.ar}`,
      '',
      '— صحيح الحديث | Hadith Sahih',
    ].join('\n');
  }

  return [
    `«${hadith.arabicText}»`,
    '',
    `"${hadith.englishText}"`,
    '',
    `${formatNarratorAttribution(hadith.narrator, 'en')}`,
    `Source: ${hadith.source.en}`,
    `Practical Benefit: ${hadith.benefit.en}`,
    '',
    '— Hadith Sahih | صحيح الحديث',
  ].join('\n');
}

/**
 * Returns a deterministic featured hadith index based on today's calendar date
 * so every visit on the same day starts on a thoughtful reflection.
 */
export function getDailyHadithIndex(totalCount: number, date: Date = new Date()): number {
  if (totalCount <= 0) return 0;
  const daySeed =
    date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  return daySeed % totalCount;
}
