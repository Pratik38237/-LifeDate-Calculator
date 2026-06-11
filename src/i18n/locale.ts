import type { Language } from './translations';

export function resolveTranslationLocale(language: Language): 'en' | 'hi' {
  return language === 'en' ? 'en' : 'hi';
}

export function getIntlLocale(language: Language): string {
  return language === 'hi' ? 'hi-IN' : 'en-US';
}

export function normalizeLanguage(value: unknown): Language {
  return value === 'hi' ? 'hi' : 'en';
}
