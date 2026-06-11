import { useLanguage } from '../i18n/LanguageContext';

interface SwapResetBarProps {
  onSwap: () => void;
  onReset: () => void;
}

export function SwapResetBar({ onSwap, onReset }: SwapResetBarProps) {
  const { t } = useLanguage();

  return (
    <div className="swap-reset-bar">
      <button type="button" className="secondary-btn" onClick={onSwap}>
        ⇄ {t('swapDates')}
      </button>
      <button type="button" className="secondary-btn" onClick={onReset}>
        ↺ {t('reset')}
      </button>
    </div>
  );
}
