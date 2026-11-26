import type { FontSize, Language, ReadingTheme } from '../types';

export interface UIStrings {
  brandTitle: string;
  heroTitle: string;
  brandSubtitle: string;
  navAll: string;
  navFavorites: string;
  navFeatured: string;
  navSettings: string;
  searchPlaceholder: string;
  searchAriaLabel: string;
  clearSearch: string;
  allCategories: string;
  chaptersHeading: string;
  favoritesOnly: string;
  readingSettings: string;
  themeLabel: string;
  fontSizeLabel: string;
  themes: Record<ReadingTheme, string>;
  fontSizes: Record<FontSize, { short: string; label: string }>;
  featuredLabel: string;
  nextFeatured: string;
  narratorPrefix: string;
  sourceLabel: string;
  benefitLabel: string;
  copyAction: string;
  shareAction: string;
  bookmarkAdd: string;
  bookmarkRemove: string;
  copiedToast: string;
  sharedToast: string;
  copyErrorToast: string;
  bookmarkAddedToast: string;
  bookmarkRemovedToast: string;
  resultsCount: (shown: number, total: number) => string;
  emptySearchTitle: string;
  emptySearchDescription: string;
  emptyFavoritesTitle: string;
  emptyFavoritesDescription: string;
  resetFilters: string;
  offlineBanner: string;
  installApp: string;
  installBannerTitle: string;
  installBannerSubtitle: string;
  installIOSButton: string;
  installIOSModalTitle: string;
  installIOSStep1: string;
  installIOSStep2: string;
  installIOSStep3: string;
  close: string;
  dismiss: string;
  footerNote: string;
  offlineReadyNote: string;
  switchLanguageAria: string;
}

export const UI_COPY: Record<Language, UIStrings> = {
  ar: {
    brandTitle: 'صحيح الحديث',
    heroTitle: 'مختاراتٌ من الصحيحين',
    brandSubtitle: 'أحاديث نبويةٌ صحيحة بالتشكيل والترجمة الإنجليزية لقراءةٍ هادئة وتدبُّرٍ يومي',
    navAll: 'الأحاديث',
    navFavorites: 'المفضلة',
    navFeatured: 'حديث مختار',
    navSettings: 'إعدادات القراءة',
    searchPlaceholder: 'ابحث في نص الحديث، الراوي، المصدر أو الباب...',
    searchAriaLabel: 'البحث في الأحاديث',
    clearSearch: 'مسح البحث',
    allCategories: 'الكل',
    chaptersHeading: 'أبواب الكتاب',
    favoritesOnly: 'المفضلة',
    readingSettings: 'تخصيص القراءة',
    themeLabel: 'سمة القراءة',
    fontSizeLabel: 'حجم الخط',
    themes: {
      parchment: 'ورقي دافئ',
      daylight: 'نهاري مشرق',
      'andalusian-olive': 'أندلسي هادئ',
      'sepia-manuscript': 'مخطوط أثري',
      'desert-sand': 'رمال السكينة',
      'emerald-dark': 'ليلي داكن',
      'sapphire-twilight': 'أزرق الشفق',
      'obsidian-gold': 'حبر وذهب',
    },
    fontSizes: {
      sm: { short: 'ص', label: 'صغير' },
      md: { short: 'م', label: 'متوسط' },
      lg: { short: 'ك', label: 'كبير' },
      xl: { short: 'ك+', label: 'كبير جدًا' },
    },
    featuredLabel: 'حديثٌ مختار للتدبّر',
    nextFeatured: 'حديث آخر',
    narratorPrefix: 'عن',
    sourceLabel: 'المصدر',
    benefitLabel: 'فائدة عملية',
    copyAction: 'نسخ الحديث',
    shareAction: 'مشاركة',
    bookmarkAdd: 'إضافة إلى المفضلة',
    bookmarkRemove: 'إزالة من المفضلة',
    copiedToast: 'تم نسخ الحديث بنجاح',
    sharedToast: 'تمت مشاركة الحديث',
    copyErrorToast: 'تعذّر النسخ إلى الحافظة',
    bookmarkAddedToast: 'أُضيف الحديث إلى المفضلة',
    bookmarkRemovedToast: 'أُزيل الحديث من المفضلة',
    resultsCount: (shown, total) => `عرض ${shown} من أصل ${total} حديثًا صحيحًا`,
    emptySearchTitle: 'لا توجد أحاديث مطابقة',
    emptySearchDescription: 'جرّب البحث بكلمات أخرى أو أعد تعيين التصنيفات لعرض جميع الأحاديث.',
    emptyFavoritesTitle: 'قائمة المفضلة فارغة بعد',
    emptyFavoritesDescription: 'اضغط على أيقونة الحفظ في أي حديث لتحتفظ به هنا للرجوع السريع.',
    resetFilters: 'عرض جميع الأحاديث',
    offlineBanner: 'وضع عدم الاتصال — جميع الأحاديث متاحة محليًا دون إنترنت',
    installApp: 'تثبيت التطبيق',
    installBannerTitle: 'ثبّت تطبيق صحيح الحديث',
    installBannerSubtitle: 'تصفح الأحاديث الصحيحة دون اتصال بالإنترنت مباشرةً من شاشتك الرئيسية.',
    installIOSButton: 'كيفية التثبيت على iOS',
    installIOSModalTitle: 'التثبيت على iPhone و iPad',
    installIOSStep1: 'افتح التطبيق عبر متصفح Safari ثم اضغط على زر المشاركة في أسفل الشاشة.',
    installIOSStep2: 'مرّر القائمة واختر «إضافة إلى الصفحة الرئيسية» (Add to Home Screen).',
    installIOSStep3: 'اضغط على «إضافة» في أعلى الزاوية ليظهر التطبيق كأيقونة مستقلة.',
    close: 'إغلاق',
    dismiss: 'إخفاء',
    footerNote: 'صحيح الحديث — مكتبة حديثية ثنائية اللغة مأخوذة من الصحيحين (البخاري ومسلم).',
    offlineReadyNote: 'يعمل بالكامل دون اتصال بالإنترنت وبخصوصية تامة على جهازك.',
    switchLanguageAria: 'التبديل إلى اللغة الإنجليزية',
  },
  en: {
    brandTitle: 'Hadith Sahih',
    heroTitle: 'Authentic Prophetic Wisdom',
    brandSubtitle: 'Curated narrations from Sahih al-Bukhari & Sahih Muslim with Arabic diacritics for calm daily reflection',
    navAll: 'Collection',
    navFavorites: 'Favorites',
    navFeatured: 'Featured',
    navSettings: 'Reading',
    searchPlaceholder: 'Search Arabic text, English translation, narrator, or source...',
    searchAriaLabel: 'Search Hadiths',
    clearSearch: 'Clear search',
    allCategories: 'All',
    chaptersHeading: 'Chapters',
    favoritesOnly: 'Favorites',
    readingSettings: 'Reading Preferences',
    themeLabel: 'Reading Theme',
    fontSizeLabel: 'Font Size',
    themes: {
      parchment: 'Warm Paper',
      daylight: 'Pure Daylight',
      'andalusian-olive': 'Olive Grove',
      'sepia-manuscript': 'Antique Sepia',
      'desert-sand': 'Desert Sand',
      'emerald-dark': 'Emerald Night',
      'sapphire-twilight': 'Sapphire Dusk',
      'obsidian-gold': 'Obsidian Gold',
    },
    fontSizes: {
      sm: { short: 'S', label: 'Small' },
      md: { short: 'M', label: 'Medium' },
      lg: { short: 'L', label: 'Large' },
      xl: { short: 'XL', label: 'Extra Large' },
    },
    featuredLabel: 'Featured Reflection',
    nextFeatured: 'Another Hadith',
    narratorPrefix: 'Narrated by',
    sourceLabel: 'Source',
    benefitLabel: 'Practical Benefit',
    copyAction: 'Copy Hadith',
    shareAction: 'Share',
    bookmarkAdd: 'Save to Favorites',
    bookmarkRemove: 'Remove from Favorites',
    copiedToast: 'Hadith copied to clipboard',
    sharedToast: 'Hadith shared successfully',
    copyErrorToast: 'Unable to copy to clipboard',
    bookmarkAddedToast: 'Saved to Favorites',
    bookmarkRemovedToast: 'Removed from Favorites',
    resultsCount: (shown, total) => `Showing ${shown} of ${total} authentic hadiths`,
    emptySearchTitle: 'No matching hadiths found',
    emptySearchDescription: 'Try different Arabic or English keywords, or reset filters to browse the full collection.',
    emptyFavoritesTitle: 'No saved favorites yet',
    emptyFavoritesDescription: 'Tap the bookmark button on any hadith card to build your personal study list.',
    resetFilters: 'Show All Hadiths',
    offlineBanner: 'Offline Mode — Full Hadith library is available locally',
    installApp: 'Install App',
    installBannerTitle: 'Install Hadith Sahih',
    installBannerSubtitle: 'Read authentic bilingual Hadiths offline anytime from your home screen.',
    installIOSButton: 'Install on iOS',
    installIOSModalTitle: 'Install on iPhone & iPad',
    installIOSStep1: 'Open this app in Safari and tap the Share button in the browser toolbar.',
    installIOSStep2: 'Scroll down the sheet and tap "Add to Home Screen".',
    installIOSStep3: 'Tap "Add" in the top corner to launch Hadith Sahih like a native app.',
    close: 'Close',
    dismiss: 'Dismiss',
    footerNote: 'Hadith Sahih — Authentic bilingual collection sourced from Sahih al-Bukhari & Sahih Muslim.',
    offlineReadyNote: '100% client-side and offline-ready. Your preferences stay private on your device.',
    switchLanguageAria: 'Switch language to Arabic',
  },
};
