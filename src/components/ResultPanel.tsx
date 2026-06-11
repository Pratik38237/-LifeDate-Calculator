import { IconTooltipButton } from './IconTooltipButton';
import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { formatNumber } from '../utils/dateHelpers';

interface ResultPanelProps {
  result: AgeResult;
  onSave: () => void;
  onCopy: () => void;
  onExportPdf: () => void;
  copyStatus: 'idle' | 'copied' | 'error';
}

export function ResultPanel({
  result,
  onSave,
  onCopy,
  onExportPdf,
  copyStatus,
}: ResultPanelProps) {
  const { t } = useLanguage();
  const { breakdown: b } = result;

  return (
    <section className="result-panel">
      <header className="result-panel__header">
        <h2>{t('result')}</h2>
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
          <IconTooltipButton label={t('tooltipSave')} onClick={onSave}>
            💾
          </IconTooltipButton>
        </div>
      </header>

      <div className="result-panel__body">
        <p className="result-panel__primary">
          <strong>
            {b.years} {t('years')} {b.months} {t('months')} {b.days} {t('days')}
          </strong>
        </p>
        <ul className="result-panel__alternates">
          <li>
            {t('or')} {b.totalMonths} {t('months')} {b.remainingDaysAfterMonths} {t('days')}
          </li>
          <li>
            {t('or')} {b.totalWeeks} {t('weeks')} {b.remainingDaysAfterWeeks} {t('days')}
          </li>
          <li>
            {t('or')} {formatNumber(b.totalDays)} {t('days')}
          </li>
          <li>
            {t('or')} {formatNumber(b.totalHours)} {t('hours')}
          </li>
          <li>
            {t('or')} {formatNumber(b.totalMinutes)} {t('minutes')}
          </li>
          <li>
            {t('or')} {formatNumber(b.totalSeconds)} {t('seconds')}
          </li>
        </ul>
      </div>
    </section>
  );
}
