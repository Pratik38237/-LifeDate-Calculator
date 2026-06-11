import { useState } from 'react';
import type { DateParts } from '../types';
import { clampDay, daysInMonth, getMonthNames } from '../utils/dateHelpers';
import { useLanguage } from '../i18n/LanguageContext';

interface DatePickerProps {
  value: DateParts;
  onChange: (value: DateParts) => void;
  label: string;
}

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

const YEAR_COUNT = 126;

export function DatePicker({ value, onChange, label }: DatePickerProps) {
  const { language } = useLanguage();
  const [open, setOpen] = useState(false);
  const [viewYear, setViewYear] = useState(value.year);
  const [viewMonth, setViewMonth] = useState(value.month);
  const monthNames = getMonthNames(language);
  const years = Array.from({ length: YEAR_COUNT }, (_, i) => new Date().getFullYear() - i);

  const firstDay = new Date(viewYear, viewMonth - 1, 1).getDay();
  const totalDays = daysInMonth(viewMonth, viewYear);
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: totalDays }, (_, i) => i + 1),
  ];

  const selectDay = (day: number) => {
    onChange(clampDay({ month: viewMonth, day, year: viewYear }));
    setOpen(false);
  };

  const goToPrevMonth = () => {
    if (viewMonth === 1) {
      setViewMonth(12);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const goToNextMonth = () => {
    if (viewMonth === 12) {
      setViewMonth(1);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const toggleOpen = () => {
    if (!open) {
      setViewYear(value.year);
      setViewMonth(value.month);
    }
    setOpen(!open);
  };

  return (
    <div className="date-picker">
      <button
        type="button"
        className="date-picker__trigger"
        onClick={toggleOpen}
        aria-expanded={open}
        aria-label={`${label} calendar picker`}
      >
        📅
      </button>
      {open && (
        <div className="date-picker__popover" role="dialog" aria-label={label}>
          <div className="date-picker__nav">
            <button type="button" onClick={goToPrevMonth} aria-label="Previous month">
              ‹
            </button>
            <div className="date-picker__nav-controls">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                aria-label={`${label} month`}
              >
                {monthNames.map((month, index) => (
                  <option key={month} value={index + 1}>
                    {month}
                  </option>
                ))}
              </select>
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                aria-label={`${label} year`}
              >
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </div>
            <button type="button" onClick={goToNextMonth} aria-label="Next month">
              ›
            </button>
          </div>
          <div className="date-picker__grid">
            {WEEKDAYS.map((d) => (
              <span key={d} className="date-picker__weekday">
                {d}
              </span>
            ))}
            {cells.map((day, i) => (
              <button
                key={`${day ?? 'e'}-${i}`}
                type="button"
                className={`date-picker__day${day === value.day && viewMonth === value.month && viewYear === value.year ? ' date-picker__day--selected' : ''}`}
                disabled={!day}
                onClick={() => day && selectDay(day)}
              >
                {day ?? ''}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
