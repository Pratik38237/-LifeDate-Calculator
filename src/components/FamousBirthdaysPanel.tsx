import { useLanguage } from '../i18n/LanguageContext';

interface FamousBirthdaysPanelProps {
  names: string[];
}

export function FamousBirthdaysPanel({ names }: FamousBirthdaysPanelProps) {
  const { t } = useLanguage();

  return (
    <section className="insight-panel premium-card">
      <h3>⭐ {t('famousBirthdaysTitle')}</h3>
      <p>{t('shareBirthdayWith')}</p>
      <ul className="insight-tags">
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </section>
  );
}
