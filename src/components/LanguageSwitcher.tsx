import { useLanguage } from '../i18n/LanguageContext';
import type { Language } from '../i18n/translations';

const OPTIONS: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'hi', label: 'हिं' },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="language-switcher">
      <span className="language-switcher__label">{t('language')}</span>
      <div className="language-switcher__buttons">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`language-switcher__btn${language === option.value ? ' language-switcher__btn--active' : ''}`}
            onClick={() => setLanguage(option.value)}
            aria-pressed={language === option.value}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
