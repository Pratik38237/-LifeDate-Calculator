import { useLanguage } from '../i18n/LanguageContext';
import { formatDateParts } from '../utils/dateHelpers';
import type { RetirementResult } from '../utils/retirement';

interface RetirementPanelProps {
  retirementAge: number;
  onRetirementAgeChange: (age: number) => void;
  result: RetirementResult;
}

export function RetirementPanel({
  retirementAge,
  onRetirementAgeChange,
  result,
}: RetirementPanelProps) {
  const { t, language } = useLanguage();

  return (
    <section className="retirement-panel">
      <h3>{t('retirement')}</h3>

      <div className="retirement-panel__controls">
        <label htmlFor="retirement-age">{t('retirementAge')}</label>
        <input
          id="retirement-age"
          type="number"
          min={40}
          max={100}
          value={retirementAge}
          onChange={(e) => onRetirementAgeChange(Number(e.target.value) || 60)}
        />
      </div>

      <div className="retirement-panel__result">
        <article>
          <span className="retirement-panel__label">{t('retirementDate')}</span>
          <strong>{formatDateParts(result.retirementDate, language)}</strong>
        </article>

        {result.status === 'pending' && result.remaining && (
          <article className="retirement-panel__highlight retirement-panel__highlight--pending">
            <span className="retirement-panel__label">{t('timeRemaining')}</span>
            <strong>
              {result.remaining.years} {t('years')} {result.remaining.months} {t('months')}{' '}
              {result.remaining.days} {t('days')}
            </strong>
            <small>
              ({result.remaining.totalDays.toLocaleString()} {t('days')})
            </small>
          </article>
        )}

        {result.status === 'retired' && result.timeSinceRetirement && (
          <article className="retirement-panel__highlight retirement-panel__highlight--retired">
            <span className="retirement-panel__label">{t('alreadyRetired')}</span>
            <strong>
              {t('retiredSince')} {result.timeSinceRetirement.years} {t('years')}{' '}
              {result.timeSinceRetirement.months} {t('months')}{' '}
              {result.timeSinceRetirement.days} {t('days')}
            </strong>
            <small>
              {t('retiredOn')} {formatDateParts(result.retirementDate, language)}
            </small>
          </article>
        )}
      </div>
    </section>
  );
}
