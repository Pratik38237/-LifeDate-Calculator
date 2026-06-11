import { IconTooltipButton } from './IconTooltipButton';
import { useLanguage } from '../i18n/LanguageContext';
import type { ComparisonResult } from '../types';
import { formatDateParts } from '../utils/dateHelpers';
import { MiniCalendar } from './MiniCalendar';

interface ComparisonPanelProps {
  names: [string, string];
  comparison: ComparisonResult;
  onCopy: () => void;
  onExportPdf: () => void;
  copyStatus: 'idle' | 'copied' | 'error';
}

export function ComparisonPanel({
  names,
  comparison,
  onCopy,
  onExportPdf,
  copyStatus,
}: ComparisonPanelProps) {
  const { t, language } = useLanguage();
  const { gap, people, target } = comparison;
  const olderName = gap.olderPersonIndex === 0 ? names[0] : names[1];
  const youngerName = gap.olderPersonIndex === 0 ? names[1] : names[0];

  return (
    <section className="comparison-panel">
      <header className="comparison-panel__header">
        <h2>{t('ageComparison')}</h2>
        <div className="result-panel__actions">
          <IconTooltipButton label={t('tooltipDownload')} onClick={onExportPdf}>
            📄
          </IconTooltipButton>
          <IconTooltipButton
            label={copyStatus === 'copied' ? t('tooltipCopied') : t('tooltipCopy')}
            onClick={onCopy}
          >
            {copyStatus === 'copied' ? '✓' : '⧉'}
          </IconTooltipButton>
        </div>
      </header>

      <p className="comparison-panel__target">
        {t('comparingOn')} <strong>{formatDateParts(target, language)}</strong>
      </p>

      <div className="comparison-panel__gap">
        {gap.totalDays === 0 ? (
          <p>{t('sameDob')}</p>
        ) : (
          <p>
            <strong>{olderName}</strong> {t('isOlderThan')}{' '}
            <strong>
              {gap.years} {t('years')} {gap.months} {t('months')} {gap.days} {t('days')}
            </strong>{' '}
            {t('olderThan')} <strong>{youngerName}</strong>
            <span className="comparison-panel__gap-sub">
              ({gap.totalDays.toLocaleString('en-US')} {t('daysDifference')})
            </span>
          </p>
        )}
      </div>

      <div className="comparison-panel__grid">
        {people.map((person, index) => (
          <article key={names[index]} className="comparison-card">
            <h3>{names[index]}</h3>
            <p className="comparison-card__age">
              {person.breakdown.years} {t('years')} {person.breakdown.months} {t('months')}{' '}
              {person.breakdown.days} {t('days')}
            </p>
            <ul className="comparison-card__details">
              <li>
                {t('born')}: {formatDateParts(person.dob, language)} ({person.dobWeekday})
              </li>
              <li>
                {t('zodiac')}: {person.westernZodiac} · {person.chineseZodiac}
              </li>
              <li>
                {t('nextBdayShort')}:{' '}
                {person.nextBirthday.daysUntil === 0
                  ? t('todayExclaim')
                  : `${t('in')} ${person.nextBirthday.daysUntil} ${t('days')}`}
              </li>
            </ul>
            <MiniCalendar date={person.dob} caption={`${names[index]} — ${t('dob')}`} />
          </article>
        ))}
      </div>
    </section>
  );
}
