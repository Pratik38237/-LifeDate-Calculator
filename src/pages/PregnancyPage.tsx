import { useMemo, useState } from 'react';
import { DateSelector } from '../components/DateSelector';
import { PdfExportBar } from '../components/PdfExportBar';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { formatDateParts, todayDateParts } from '../utils/dateHelpers';
import { downloadPregnancyPdf } from '../utils/pdfBuilders';
import { calculatePregnancyFromLmp } from '../utils/pregnancy';

export function PregnancyPage() {
  const { t, language } = useLanguage();
  const [lmp, setLmp] = useState<DateParts>(() => todayDateParts());
  const [asOf, setAsOf] = useState<DateParts>(() => todayDateParts());

  const result = useMemo(() => calculatePregnancyFromLmp(lmp, asOf), [lmp, asOf]);

  const handleExportPdf = () => {
    downloadPregnancyPdf({ t, language, lmp, asOf, result });
  };

  return (
    <main className="app__main">
      <PdfExportBar onExport={handleExportPdf} />
      <section className="pregnancy-panel premium-card">
        <div className="pregnancy-panel__stats">
          <article>
            <strong>
              {result.weeks} {t('weeks')} {result.days} {t('days')}
            </strong>
            <span>{t('gestationalAge')}</span>
          </article>
          <article>
            <strong>
              {t('trimester')} {result.trimester}
            </strong>
            <span>{t('currentStage')}</span>
          </article>
          <article>
            <strong>{formatDateParts(result.dueDate, language)}</strong>
            <span>{t('dueDateLabel')}</span>
          </article>
          <article>
            <strong>
              {result.daysRemaining} {t('days')}
            </strong>
            <span>{t('untilDueDate')}</span>
          </article>
        </div>
      </section>

      <section className="form-panel">
        <DateSelector label={t('lmp')} value={lmp} onChange={setLmp} idPrefix="lmp" />
        <DateSelector label={t('asOfDate')} value={asOf} onChange={setAsOf} idPrefix="asof" />
      </section>
    </main>
  );
}
