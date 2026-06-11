import { useLanguage } from '../i18n/LanguageContext';

interface NakshatraPanelProps {
  nakshatra: string;
  rashi: string;
}

export function NakshatraPanel({ nakshatra, rashi }: NakshatraPanelProps) {
  const { t } = useLanguage();

  return (
    <section className="insight-panel premium-card">
      <h3>🕉️ {t('nakshatraRashi')}</h3>
      <div className="insight-stats">
        <article>
          <strong>{nakshatra}</strong>
          <span>{t('nakshatra')}</span>
        </article>
        <article>
          <strong>{rashi}</strong>
          <span>{t('rashi')}</span>
        </article>
      </div>
      <small className="insight-disclaimer">{t('approximationDisclaimer')}</small>
    </section>
  );
}
