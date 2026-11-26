export type Language = 'ar' | 'en';

export type ReadingTheme =
  | 'parchment'
  | 'emerald-dark'
  | 'daylight'
  | 'andalusian-olive'
  | 'sepia-manuscript'
  | 'desert-sand'
  | 'sapphire-twilight'
  | 'obsidian-gold';

export type FontSize = 'sm' | 'md' | 'lg' | 'xl';

export interface BilingualText {
  ar: string;
  en: string;
}

export interface CategoryDefinition {
  id: string;
  index: string;
  label: BilingualText;
}

export interface Hadith {
  id: string;
  number: number;
  categoryId: string;
  category: BilingualText;
  arabicText: string;
  englishText: string;
  narrator: BilingualText;
  source: BilingualText;
  benefit: BilingualText;
}
