import ar from './locales/ar.json';
import en from './locales/en.json';

// اللغات التي لها ملفات ترجمة فعلية. باقي اللغات العشر موثّقة كمهام معلقة في docs/PROJECT_STATUS.md.
export const SUPPORTED_LOCALES = { ar, en } as const;
export type LocaleCode = keyof typeof SUPPORTED_LOCALES;
export type TranslationKey = keyof typeof ar;

export const RTL_LOCALES: LocaleCode[] = ['ar'];

// العربية هي اللغة الافتراضية دائمًا، بغض النظر عن لغة الجهاز.
// لاحقًا تُحفظ اختيار المستخدم من صفحة الإعدادات ويُقرأ هنا.
export function resolveDefaultLocale(): LocaleCode {
  return 'ar';
}

export function t(locale: LocaleCode, key: TranslationKey): string {
  const dict = SUPPORTED_LOCALES[locale] as Record<string, string>;
  return dict[key] ?? (ar as Record<string, string>)[key] ?? key;
}
