import test from 'node:test';
import assert from 'node:assert/strict';
import { ALL_THEMES, DARK_THEMES, THEME_META_COLORS, isDarkTheme } from './storage';
import { UI_COPY } from './i18n';

test('all 8 reading themes have bilingual labels, meta colors, and accurate dark/light classification', () => {
  assert.equal(ALL_THEMES.length, 8);
  assert.equal(DARK_THEMES.size, 3);

  for (const theme of ALL_THEMES) {
    assert.equal(UI_COPY.ar.themes[theme].trim().length > 0, true, `Missing AR label for ${theme}`);
    assert.equal(UI_COPY.en.themes[theme].trim().length > 0, true, `Missing EN label for ${theme}`);
    assert.match(THEME_META_COLORS[theme], /^#[0-9a-f]{6}$/i);
  }

  assert.equal(isDarkTheme('parchment'), false);
  assert.equal(isDarkTheme('daylight'), false);
  assert.equal(isDarkTheme('andalusian-olive'), false);
  assert.equal(isDarkTheme('sepia-manuscript'), false);
  assert.equal(isDarkTheme('desert-sand'), false);
  assert.equal(isDarkTheme('emerald-dark'), true);
  assert.equal(isDarkTheme('sapphire-twilight'), true);
  assert.equal(isDarkTheme('obsidian-gold'), true);
});
