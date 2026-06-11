import { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

interface PdfExportBarProps {
  onExport: () => void;
  disabled?: boolean;
  className?: string;
}

export function PdfExportBar({ onExport, disabled = false, className }: PdfExportBarProps) {
  const { t } = useLanguage();
  const [exported, setExported] = useState(false);

  const handleClick = () => {
    if (disabled) return;
    onExport();
    setExported(true);
    window.setTimeout(() => setExported(false), 2200);
  };

  return (
    <div className={`pdf-export-bar${className ? ` ${className}` : ''}`}>
      <button
        type="button"
        className="pdf-export-bar__btn"
        onClick={handleClick}
        disabled={disabled}
        aria-label={t('exportPdf')}
      >
        <span className="pdf-export-bar__icon" aria-hidden="true">
          📄
        </span>
        {exported ? t('pdfExported') : t('exportPdf')}
      </button>
    </div>
  );
}
