import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { getBirthdayOnAge, getEndOfYear } from '../utils/milestones';

interface DatePresetsProps {
  dob: DateParts;
  onSelectTarget: (target: DateParts) => void;
  onSelectToday: () => void;
}

export function DatePresets({ dob, onSelectTarget, onSelectToday }: DatePresetsProps) {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const presets = [
    { label: t('presetToday'), action: onSelectToday },
    { label: t('presetEndOfYear'), action: () => onSelectTarget(getEndOfYear(year)) },
    { label: t('preset18'), action: () => onSelectTarget(getBirthdayOnAge(dob, 18)) },
    { label: t('preset21'), action: () => onSelectTarget(getBirthdayOnAge(dob, 21)) },
    { label: t('preset50'), action: () => onSelectTarget(getBirthdayOnAge(dob, 50)) },
  ];

  return (
    <div className="date-presets">
      <span className="date-presets__label">{t('quickPresets')}</span>
      <div className="date-presets__buttons">
        {presets.map((preset) => (
          <button
            key={preset.label}
            type="button"
            className="preset-btn"
            onClick={preset.action}
          >
            {preset.label}
          </button>
        ))}
      </div>
    </div>
  );
}
