import { IconTooltipButton } from './IconTooltipButton';
import type { AgeResult, AnniversaryType } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { formatDateParts } from '../utils/dateHelpers';
import { MiniCalendar } from './MiniCalendar';

interface AnniversaryPanelProps {
  eventName: string;
  eventType: AnniversaryType;
  result: AgeResult;
  onCopy: () => void;
  onExportPdf: () => void;
  copyStatus: 'idle' | 'copied' | 'error';
}

const TYPE_EMOJI: Record<AnniversaryType, string> = {
  wedding: '💍',
  work: '💼',
  custom: '🎉',
};

export function AnniversaryPanel({
  eventName,
  eventType,
  result,
  onCopy,
  onExportPdf,
  copyStatus,
}: AnniversaryPanelProps) {
  const { t } = useLanguage();
  const { breakdown: b } = result;

  return (
    <section className="anniversary-panel">
      <header className="anniversary-panel__header">
        <h2>
          {TYPE_EMOJI[eventType]} {t('anniversaryResult')}
        </h2>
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

      <div className="anniversary-panel__body">
        <p className="anniversary-panel__event">
          <strong>{eventName}</strong>
        </p>
        <p className="result-panel__primary">
          <strong>
            {b.years} {t('years')} {b.months} {t('months')} {b.days} {t('days')}
          </strong>
        </p>
        <p className="anniversary-panel__since">
          {t('sinceEvent')} <strong>{formatDateParts(result.dob)}</strong> {t('to')}{' '}
          <strong>{formatDateParts(result.target)}</strong>
        </p>
      </div>

      <div className="calendar-row anniversary-panel__calendars">
        <MiniCalendar date={result.dob} caption={t('eventDate')} />
        <span className="calendar-row__divider" aria-hidden="true">
          ···
        </span>
        <MiniCalendar date={result.target} caption={t('anniversaryOn')} />
      </div>
    </section>
  );
}
