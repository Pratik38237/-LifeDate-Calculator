import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { formatDateParts, getWeekday, MONTHS_SHORT } from '../utils/dateHelpers';

interface ExtraInfoProps {
  result: AgeResult;
}

export function ExtraInfo({ result }: ExtraInfoProps) {
  const { t, language } = useLanguage();
  const { nextBirthday } = result;
  const nextDateLabel = `${MONTHS_SHORT[nextBirthday.date.getMonth()]} ${nextBirthday.date.getDate()}, ${nextBirthday.date.getFullYear()}`;

  return (
    <section className="extra-info">
      <h3>{t('moreDetails')}</h3>
      <div className="extra-info__grid">
        <article>
          <span className="extra-info__label">{t('bornOn')}</span>
          <strong>{getWeekday(result.dob, language)}</strong>
        </article>
        <article>
          <span className="extra-info__label">{t('targetDay')}</span>
          <strong>{getWeekday(result.target, language)}</strong>
        </article>
        <article>
          <span className="extra-info__label">{t('westernZodiac')}</span>
          <strong>{result.westernZodiac}</strong>
        </article>
        <article>
          <span className="extra-info__label">{t('chineseZodiac')}</span>
          <strong>{result.chineseZodiac}</strong>
        </article>
        <article>
          <span className="extra-info__label">{t('nextBirthday')}</span>
          <strong>
            {nextBirthday.daysUntil === 0
              ? t('todayExclaim')
              : `${nextBirthday.daysUntil} ${t('days')}`}
          </strong>
          <small>
            {nextDateLabel} · {t('turning')} {nextBirthday.turningAge}
          </small>
        </article>
        <article>
          <span className="extra-info__label">{t('leapYearsLived')}</span>
          <strong>{result.breakdown.leapYearsLived}</strong>
        </article>
      </div>
      <p className="extra-info__summary">
        {t('fromTo')} <strong>{formatDateParts(result.dob, language)}</strong> {t('to')}{' '}
        <strong>{formatDateParts(result.target, language)}</strong>
      </p>
    </section>
  );
}
