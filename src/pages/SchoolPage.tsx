import { useMemo, useState } from 'react';
import { DateSelector } from '../components/DateSelector';
import { PdfExportBar } from '../components/PdfExportBar';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { formatDateParts, todayDateParts } from '../utils/dateHelpers';
import { downloadSchoolPdf } from '../utils/pdfBuilders';
import { calculateSchoolAdmission } from '../utils/schoolAdmission';

export function SchoolPage() {
  const { t, language } = useLanguage();
  const [dob, setDob] = useState<DateParts>(() => todayDateParts());
  const [admissionYear, setAdmissionYear] = useState(new Date().getFullYear());

  const result = useMemo(
    () => calculateSchoolAdmission(dob, admissionYear),
    [dob, admissionYear],
  );

  const ageLabel = result.dobAfterCutoff
    ? t('dobAfterCutoff')
    : `${result.ageOnCutoff.years} ${t('years')} ${result.ageOnCutoff.months} ${t('months')} ${result.ageOnCutoff.days} ${t('days')}`;

  const eligibilityLabel = result.eligible ? t('eligible') : t('notEligible');
  const gradeLabel = result.eligible ? result.gradeSuggestion : t('notEligibleClass1');

  const handleExportPdf = () => {
    downloadSchoolPdf({ t, language, dob, admissionYear, result });
  };

  return (
    <main className="app__main">
      <PdfExportBar onExport={handleExportPdf} />
      <section className="school-panel premium-card">
        <div className="school-panel__stats">
          <article>
            <strong>{formatDateParts(result.cutoffDate, language)}</strong>
            <span>{t('cutoffDateLabel')}</span>
          </article>
          <article>
            <strong>{ageLabel}</strong>
            <span>{t('ageOnCutoff')}</span>
          </article>
          <article
            className={
              result.eligible ? 'school-panel__stat--eligible' : 'school-panel__stat--ineligible'
            }
          >
            <strong>
              {result.eligible ? '✓' : '✗'} {eligibilityLabel}
            </strong>
            <span>{t('eligibilityStatus')}</span>
          </article>
          <article>
            <strong>{gradeLabel}</strong>
            <span>{t('gradeSuggestion')}</span>
          </article>
        </div>
        <p className="insight-disclaimer">{t('schoolDisclaimer')}</p>
      </section>

      <section className="form-panel">
        <div className="form-panel__fields">
          <DateSelector label={t('dob')} value={dob} onChange={setDob} idPrefix="dob" />
          <div className="panel-field">
            <label htmlFor="admission-year">{t('admissionYear')}</label>
            <input
              id="admission-year"
              className="panel-field__input"
              type="number"
              value={admissionYear}
              onChange={(e) => setAdmissionYear(Number(e.target.value))}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
