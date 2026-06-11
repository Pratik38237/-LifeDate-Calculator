import { useLanguage } from '../i18n/LanguageContext';

interface HistoricalEventsPanelProps {
  year: number;
  event: string;
}

export function HistoricalEventsPanel({ year, event }: HistoricalEventsPanelProps) {
  const { t } = useLanguage();

  return (
    <section className="insight-panel premium-card">
      <h3>📜 {t('bornInYear')} {year}</h3>
      <p className="insight-highlight">{event}</p>
    </section>
  );
}
