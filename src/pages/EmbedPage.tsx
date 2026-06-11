import { useMemo, useState } from 'react';
import { DateSelector } from '../components/DateSelector';
import { PdfExportBar } from '../components/PdfExportBar';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { todayDateParts } from '../utils/dateHelpers';
import { downloadEmbedPdf } from '../utils/pdfBuilders';

export function EmbedPage() {
  const { t, language } = useLanguage();
  const [dob, setDob] = useState<DateParts>(() => todayDateParts());
  const [width, setWidth] = useState(400);
  const [height, setHeight] = useState(520);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');

  const embedSrc = useMemo(() => {
    const origin = window.location.origin;
    return `${origin}/?dob=${dob.year}-${dob.month}-${dob.day}&mode=single`;
  }, [dob]);

  const embedCode = useMemo(
    () =>
      `<iframe src="${embedSrc}" width="${width}" height="${height}" style="border:0;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.12)" title="LifeDate Calculator" loading="lazy"></iframe>`,
    [embedSrc, width, height],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(embedCode);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2000);
    } catch {
      setCopyStatus('error');
      window.setTimeout(() => setCopyStatus('idle'), 2000);
    }
  };

  const handleExportPdf = () => {
    downloadEmbedPdf({ t, language, dob, width, height, embedSrc, embedCode });
  };

  return (
    <main className="app__main">
      <PdfExportBar onExport={handleExportPdf} />
      <section className="embed-panel premium-card">
        <p className="embed-panel__intro">{t('embedDesc')}</p>

        <div className="embed-panel__layout">
          <div className="embed-panel__preview-block">
            <h3 className="embed-panel__heading">{t('embedPreview')}</h3>
            <div className="embed-panel__preview">
              <iframe
                src={embedSrc}
                title="LifeDate Calculator preview"
                width={width}
                height={height}
                loading="lazy"
              />
            </div>
          </div>

          <div className="embed-panel__code-block">
            <h3 className="embed-panel__heading">{t('embedCodeLabel')}</h3>
            <textarea className="embed-panel__code" readOnly value={embedCode} rows={8} />
            <button type="button" className="secondary-btn embed-panel__copy" onClick={handleCopy}>
              {copyStatus === 'copied'
                ? t('tooltipCopied')
                : copyStatus === 'error'
                  ? t('copyFailed')
                  : t('copyEmbedCode')}
            </button>
          </div>
        </div>
      </section>

      <section className="form-panel">
        <div className="form-panel__fields">
          <DateSelector label={t('defaultDobEmbed')} value={dob} onChange={setDob} idPrefix="embed-dob" />
          <div className="panel-field-grid">
            <div className="panel-field">
              <label htmlFor="embed-width">{t('embedWidth')}</label>
              <input
                id="embed-width"
                className="panel-field__input"
                type="number"
                min={280}
                max={1200}
                value={width}
                onChange={(e) => setWidth(Number(e.target.value))}
              />
            </div>
            <div className="panel-field">
              <label htmlFor="embed-height">{t('embedHeight')}</label>
              <input
                id="embed-height"
                className="panel-field__input"
                type="number"
                min={320}
                max={1200}
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
