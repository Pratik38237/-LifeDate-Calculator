import { useLanguage } from '../i18n/LanguageContext';
import type { DateParts } from '../types';
import { toDate } from '../utils/dateHelpers';
import { getIntlLocale } from '../i18n/locale';

interface MiniCalendarProps {
  date: DateParts;
  caption: string;
}

export function MiniCalendar({ date, caption }: MiniCalendarProps) {
  const { language } = useLanguage();
  const locale = getIntlLocale(language);
  const firstDay = new Date(date.year, date.month - 1, 1).getDay();
  const daysInMonth = new Date(date.year, date.month, 0).getDate();
  const cells: (number | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const monthTitle = new Intl.DateTimeFormat(locale, {
    month: 'short',
    year: 'numeric',
  }).format(toDate(date));

  const weekdayLabels = Array.from({ length: 7 }, (_, day) =>
    new Intl.DateTimeFormat(locale, { weekday: 'narrow' }).format(new Date(2024, 0, day + 7)),
  );

  return (
    <div className="mini-calendar">
      <p className="mini-calendar__caption">{caption}</p>
      <h3 className="mini-calendar__title">{monthTitle}</h3>
      <div className="mini-calendar__grid" role="grid" aria-label={`${caption} calendar`}>
        {weekdayLabels.map((day) => (
          <span key={day} className="mini-calendar__weekday" role="columnheader">
            {day}
          </span>
        ))}
        {cells.map((day, index) => (
          <span
            key={`${day ?? 'empty'}-${index}`}
            className={`mini-calendar__day${day === date.day ? ' mini-calendar__day--highlight' : ''}${day ? '' : ' mini-calendar__day--empty'}`}
            role="gridcell"
          >
            {day ?? ''}
          </span>
        ))}
      </div>
    </div>
  );
}
