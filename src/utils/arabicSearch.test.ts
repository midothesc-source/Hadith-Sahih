import test from 'node:test';
import assert from 'node:assert/strict';
import { CATEGORIES, HADITHS } from '../data/hadiths';
import {
  MAX_SEARCH_LENGTH,
  countByCategory,
  filterHadiths,
  formatHadithForCopy,
  formatNarratorAttribution,
  getDailyHadithIndex,
  normalizeArabic,
  sanitizeSearchQuery,
} from './arabicSearch';

test('normalizeArabic strips diacritics, tatweel, and normalizes alef/hamza/taa marbuta/alef maksura', () => {
  assert.equal(normalizeArabic('إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ'), 'انما الاعمال بالنيات');
  assert.equal(normalizeArabic('الرَّحْمَةُ'), 'الرحمه');
  assert.equal(normalizeArabic('إِلَىٰ الهُدَى'), 'الي الهدي');
  assert.equal(normalizeArabic('مُؤْمِنٍ وَسَائِلٍ'), 'مومن وسايل');
  assert.equal(normalizeArabic('سُـبْـحَـانَ   اللَّهِ'), 'سبحان الله');
});

test('sanitizeSearchQuery strips control characters and caps length safely', () => {
  const dirty = 'hello\u0000\u0007world' + 'a'.repeat(200);
  const sanitized = sanitizeSearchQuery(dirty);
  assert.equal(sanitized.length, MAX_SEARCH_LENGTH);
  assert.equal(sanitized.startsWith('helloworld'), true);
  assert.equal(sanitized.includes('\u0000'), false);
});

test('filterHadiths matches Arabic without hamza or diacritics and English queries', () => {
  const intentionsMatches = filterHadiths(HADITHS, {
    categoryId: 'all',
    favoritesOnly: false,
    favoriteIds: new Set(),
    query: 'انما الاعمال بالنيات',
  });
  assert.equal(intentionsMatches.length >= 1, true);
  assert.equal(intentionsMatches[0].id, 'faith-01');

  const mercyTaaMarbutaMatches = filterHadiths(HADITHS, {
    categoryId: 'all',
    favoritesOnly: false,
    favoriteIds: new Set(),
    query: 'الرحمه',
  });
  assert.equal(mercyTaaMarbutaMatches.length >= 1, true);

  const englishMatches = filterHadiths(HADITHS, {
    categoryId: 'all',
    favoritesOnly: false,
    favoriteIds: new Set(),
    query: 'wrestling anger',
  });
  assert.equal(englishMatches.length, 1);
  assert.equal(englishMatches[0].id, 'character-02');
});

test('filterHadiths respects categoryId and favoritesOnly filters', () => {
  const worshipOnly = filterHadiths(HADITHS, {
    categoryId: 'worship',
    favoritesOnly: false,
    favoriteIds: new Set(),
    query: '',
  });
  assert.equal(worshipOnly.length, 8);
  assert.equal(
    worshipOnly.every((h) => h.categoryId === 'worship'),
    true
  );

  const favOnly = filterHadiths(HADITHS, {
    categoryId: 'all',
    favoritesOnly: true,
    favoriteIds: new Set(['faith-01', 'dhikr-01']),
    query: '',
  });
  assert.equal(favOnly.length, 2);
  assert.deepEqual(
    favOnly.map((h) => h.id),
    ['faith-01', 'dhikr-01']
  );
});

test('formatHadithForCopy preserves Arabic matn in both AR and EN modes', () => {
  const sample = HADITHS[0];
  const arCopy = formatHadithForCopy(sample, 'ar');
  const enCopy = formatHadithForCopy(sample, 'en');

  assert.equal(arCopy.includes(sample.arabicText), true);
  assert.equal(arCopy.includes(sample.source.ar), true);
  assert.equal(enCopy.includes(sample.arabicText), true);
  assert.equal(enCopy.includes(sample.englishText), true);
  assert.equal(enCopy.includes(sample.source.en), true);
});

test('dataset integrity: at least 48 authentic hadiths, 6 categories, unique IDs, diacritics present', () => {
  assert.equal(CATEGORIES.length, 6);
  assert.equal(HADITHS.length, 48);

  const ids = new Set(HADITHS.map((h) => h.id));
  assert.equal(ids.size, HADITHS.length);

  const counts = countByCategory(HADITHS);
  for (const cat of CATEGORIES) {
    assert.equal(counts[cat.id], 8, `Expected 8 hadiths in category ${cat.id}`);
  }

  const diacriticRegex = /[\u064B-\u065F]/;
  for (const h of HADITHS) {
    assert.equal(diacriticRegex.test(h.arabicText), true, `Missing diacritics in ${h.id}`);
    assert.equal(h.englishText.trim().length > 10, true);
    assert.equal(h.narrator.ar.trim().length > 3, true);
    assert.equal(h.narrator.en.trim().length > 3, true);
    assert.equal(h.source.ar.trim().length > 3, true);
    assert.equal(h.source.en.trim().length > 3, true);
    assert.equal(h.benefit.ar.trim().length > 10, true);
    assert.equal(h.benefit.en.trim().length > 10, true);
  }

  const idx = getDailyHadithIndex(HADITHS.length, new Date('2026-11-26T12:00:00Z'));
  assert.equal(idx >= 0 && idx < HADITHS.length, true);
});

test('formatNarratorAttribution applies classical Arabic genitive case after عن', () => {
  assert.equal(
    formatNarratorAttribution(
      { ar: 'أبو هريرة رضي الله عنه', en: 'Abu Hurayrah (may Allah be pleased with him)' },
      'ar'
    ),
    'عن أبي هريرة رضي الله عنه'
  );
  assert.equal(
    formatNarratorAttribution(
      { ar: 'عمر بن الخطاب رضي الله عنه', en: 'Umar ibn al-Khattab (may Allah be pleased with him)' },
      'ar'
    ),
    'عن عمر بن الخطاب رضي الله عنه'
  );
  assert.equal(
    formatNarratorAttribution(
      { ar: 'أبو هريرة رضي الله عنه', en: 'Abu Hurayrah (may Allah be pleased with him)' },
      'en'
    ),
    'Narrated by Abu Hurayrah (may Allah be pleased with him)'
  );
});
