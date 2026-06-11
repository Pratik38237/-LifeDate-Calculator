import type { DateParts } from '../types';
import { toDate } from './dateHelpers';

const INDIA_HOLIDAYS_2026 = new Set([
  '2026-1-26', '2026-3-4', '2026-3-30', '2026-4-14', '2026-5-1',
  '2026-8-15', '2026-10-2', '2026-10-20', '2026-11-8', '2026-12-25',
]);

function dateKey(d: Date): string {
  return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
}

export function countBusinessDays(
  start: DateParts,
  end: DateParts,
  country: 'IN' | 'US' | 'UK' = 'IN',
): { businessDays: number; holidays: number } {
  const cursor = toDate(start);
  const last = toDate(end);
  let businessDays = 0;
  let holidays = 0;
  const holidaySet = country === 'IN' ? INDIA_HOLIDAYS_2026 : new Set<string>();

  while (cursor <= last) {
    const day = cursor.getDay();
    const key = dateKey(cursor);
    const isWeekend = day === 0 || day === 6;
    const isHoliday = holidaySet.has(key);

    if (isHoliday) holidays += 1;
    if (!isWeekend && !isHoliday) businessDays += 1;

    cursor.setDate(cursor.getDate() + 1);
  }

  return { businessDays, holidays };
}
