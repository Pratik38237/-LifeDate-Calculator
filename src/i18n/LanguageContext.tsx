import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { getIntlLocale, normalizeLanguage, resolveTranslationLocale } from './locale';
import { translations, type Language, type TranslationKey } from './translations';

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: TranslationKey) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [storedLanguage, setLanguageState] = useLocalStorage<Language>('age-calculator-lang', 'en');
  const language = normalizeLanguage(storedLanguage);

  const translationLocale = resolveTranslationLocale(language);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, [setLanguageState]);

  const t = useCallback(
    (key: TranslationKey) => translations[translationLocale][key] ?? translations.en[key],
    [translationLocale],
  );

  useEffect(() => {
    document.documentElement.lang = getIntlLocale(language);
  }, [language]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== 'age-calculator-lang' || !event.newValue) return;
      try {
        const next = normalizeLanguage(JSON.parse(event.newValue));
        setLanguageState(next);
      } catch {
        // ignore invalid storage payloads
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [setLanguageState]);

  const value = useMemo(
    () => ({ language, setLanguage, t }),
    [language, setLanguage, t],
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
