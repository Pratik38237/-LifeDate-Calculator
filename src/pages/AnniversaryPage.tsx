import { useMemo, useState } from 'react';
import { AnniversaryPanel } from '../components/AnniversaryPanel';
import { PdfExportBar } from '../components/PdfExportBar';
import { DateSelector } from '../components/DateSelector';
import { useLanguage } from '../i18n/LanguageContext';
import type { AnniversaryType, DateParts } from '../types';
import { calculateAge } from '../utils/ageCalculator';
import { todayDateParts } from '../utils/dateHelpers';
import { downloadAnniversaryPdf } from '../utils/pdfBuilders';

export function AnniversaryPage() {
  const { t, language } = useLanguage();
  const [eventDate, setEventDate] = useState<DateParts>(() => todayDateParts());
  const [target, setTarget] = useState<DateParts>(() => todayDateParts());
  const [eventName, setEventName] = useState('Our Wedding');
  const [eventType, setEventType] = useState<AnniversaryType>('wedding');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const result = useMemo(() => {
    try {
      return { data: calculateAge(eventDate, target), error: null };
    } catch (err) {
      return { data: null, error: err instanceof Error ? err.message : t('errorGeneric') };
    }
  }, [eventDate, target, t]);

  const handleExportPdf = () => {
    if (!result.data) return;
    downloadAnniversaryPdf({
      t,
      language,
      eventName,
      eventType,
      result: result.data,
    });
  };

  return (
    <main className="app__main">
      {result.data && (
        <>
          <PdfExportBar onExport={handleExportPdf} />
        <AnniversaryPanel
          eventName={eventName}
          eventType={eventType}
          result={result.data}
          onCopy={async () => {
            try {
              await navigator.clipboard.writeText(eventName);
              setCopyStatus('copied');
            } catch {
              setCopyStatus('error');
            }
          }}
          onExportPdf={handleExportPdf}
          copyStatus={copyStatus}
        />
        </>
      )}
      {result.error && <div className="error-banner">{result.error}</div>}

      <section className="form-panel">
        <div className="anniversary-fields">
          <div className="person-field">
            <label className="person-field__name-label">{t('eventName')}</label>
            <input className="person-field__name-input" value={eventName} onChange={(e) => setEventName(e.target.value)} />
          </div>
          <div className="person-field">
            <label className="person-field__name-label">{t('eventType')}</label>
            <select className="person-field__name-input" value={eventType} onChange={(e) => setEventType(e.target.value as AnniversaryType)}>
              <option value="wedding">{t('typeWedding')}</option>
              <option value="work">{t('typeWork')}</option>
              <option value="custom">{t('typeCustom')}</option>
            </select>
          </div>
        </div>
        <DateSelector label={t('eventDate')} value={eventDate} onChange={setEventDate} idPrefix="event" />
        <DateSelector label={t('anniversaryOn')} value={target} onChange={setTarget} idPrefix="target" />
      </section>
    </main>
  );
}
