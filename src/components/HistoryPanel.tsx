import { useLanguage } from '../i18n/LanguageContext';
import type { SavedCalculation } from '../types';
import { formatDateParts } from '../utils/dateHelpers';

interface HistoryPanelProps {
  history: SavedCalculation[];
  onLoad: (item: SavedCalculation) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

export function HistoryPanel({ history, onLoad, onRemove, onClear }: HistoryPanelProps) {
  const { t, language } = useLanguage();

  if (history.length === 0) {
    return null;
  }

  return (
    <section className="history-panel">
      <header className="history-panel__header">
        <h3>{t('savedCalculations')}</h3>
        <button type="button" className="text-btn" onClick={onClear}>
          {t('clearAll')}
        </button>
      </header>
      <ul className="history-panel__list">
        {history.map((item) => (
          <li key={item.id} className="history-item">
            <button type="button" className="history-item__load" onClick={() => onLoad(item)}>
              <strong>{item.label}</strong>
              <span>
                {formatDateParts(item.result.dob, language)} →{' '}
                {formatDateParts(item.result.target, language)}
              </span>
              <span>
                {item.result.breakdown.years}y {item.result.breakdown.months}m{' '}
                {item.result.breakdown.days}d
              </span>
            </button>
            <button
              type="button"
              className="history-item__remove"
              onClick={() => onRemove(item.id)}
              aria-label={`Remove ${item.label}`}
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
