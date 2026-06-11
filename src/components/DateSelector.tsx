import { DatePicker } from './DatePicker';
import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { clampDay, daysInMonth, getMonthNames } from '../utils/dateHelpers';

interface DateSelectorProps {
  label: string;
  value: DateParts;
  onChange: (value: DateParts) => void;
  idPrefix: string;
}

export function DateSelector({ label, value, onChange, idPrefix }: DateSelectorProps) {
  const { language } = useLanguage();
  const monthNames = getMonthNames(language);
  const maxDay = daysInMonth(value.month, value.year);
  const years = Array.from({ length: 126 }, (_, i) => new Date().getFullYear() - i);
  const days = Array.from({ length: maxDay }, (_, i) => i + 1);

  const update = (patch: Partial<DateParts>) => {
    onChange(clampDay({ ...value, ...patch }));
  };

  return (
    <div className="date-selector">
      <label className="date-selector__label" htmlFor={`${idPrefix}-month`}>
        {label}
      </label>
      <div className="date-selector__inputs">
        <DatePicker value={value} onChange={onChange} label={label} />
        <select
          id={`${idPrefix}-month`}
          value={value.month}
          onChange={(e) => update({ month: Number(e.target.value) })}
          aria-label={`${label} month`}
        >
          {monthNames.map((month, index) => (
            <option key={month} value={index + 1}>
              {month}
            </option>
          ))}
        </select>

        <select
          id={`${idPrefix}-day`}
          value={value.day}
          onChange={(e) => update({ day: Number(e.target.value) })}
          aria-label={`${label} day`}
        >
          {days.map((day) => (
            <option key={day} value={day}>
              {day}
            </option>
          ))}
        </select>

        <select
          id={`${idPrefix}-year`}
          value={value.year}
          onChange={(e) => update({ year: Number(e.target.value) })}
          aria-label={`${label} year`}
        >
          {years.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
