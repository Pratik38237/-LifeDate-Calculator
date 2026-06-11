import { useLanguage } from '../i18n/LanguageContext';
import type { TimeParts } from '../types';

interface TimeOfBirthInputProps {
  value: TimeParts;
  onChange: (value: TimeParts) => void;
  label?: string;
}

export function TimeOfBirthInput({ value, onChange, label }: TimeOfBirthInputProps) {
  const { t } = useLanguage();

  return (
    <div className="time-input">
      <label className="date-selector__label">{label ?? t('includeTimeOfBirth')}</label>
      <div className="time-input__fields">
        <select
          value={value.hour}
          onChange={(e) => onChange({ ...value, hour: Number(e.target.value) })}
          aria-label="Hour"
        >
          {Array.from({ length: 24 }, (_, h) => (
            <option key={h} value={h}>
              {String(h).padStart(2, '0')}
            </option>
          ))}
        </select>
        <span>:</span>
        <select
          value={value.minute}
          onChange={(e) => onChange({ ...value, minute: Number(e.target.value) })}
          aria-label="Minute"
        >
          {Array.from({ length: 60 }, (_, m) => (
            <option key={m} value={m}>
              {String(m).padStart(2, '0')}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
