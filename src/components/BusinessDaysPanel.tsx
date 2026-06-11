import { useLanguage } from '../i18n/LanguageContext';

interface BusinessDaysPanelProps {
  businessDays: number;
  holidays: number;
}

export function BusinessDaysPanel({ businessDays, holidays }: BusinessDaysPanelProps) {
  const { t } = useLanguage();

  return (
    <section className="insight-panel premium-card">
      <h3>💼 {t('businessDaysTitle')}</h3>
      <div className="insight-stats">
        <article>
          <strong>{businessDays.toLocaleString()}</strong>
          <span>{t('businessDaysLabel')}</span>
        </article>
        <article>
          <strong>{holidays.toLocaleString()}</strong>
          <span>{t('publicHolidays')}</span>
        </article>
      </div>
    </section>
  );
}
