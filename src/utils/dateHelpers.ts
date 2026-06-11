import { getIntlLocale } from '../i18n/locale';
import type { Language } from '../i18n/translations';
import type { DateParts } from '../types';

export const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

export const MONTHS_HI = [
  'जनवरी',
  'फ़रवरी',
  'मार्च',
  'अप्रैल',
  'मई',
  'जून',
  'जुलाई',
  'अगस्त',
  'सितंबर',
  'अक्टूबर',
  'नवंबर',
  'दिसंबर',
] as const;

export const MONTHS_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
] as const;

export const WEEKDAYS_HI = [
  'रविवार',
  'सोमवार',
  'मंगलवार',
  'बुधवार',
  'गुरुवार',
  'शुक्रवार',
  'शनिवार',
] as const;

export function todayDateParts(): DateParts {
  const now = new Date();
  return { month: now.getMonth() + 1, day: now.getDate(), year: now.getFullYear() };
}

export function daysInMonth(month: number, year: number): number {
  return new Date(year, month, 0).getDate();
}

export function toDate({ month, day, year }: DateParts): Date {
  return new Date(year, month - 1, day);
}

export function isValidDateParts(parts: DateParts): boolean {
  const { month, day, year } = parts;
  if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1) {
    return false;
  }
  return day <= daysInMonth(month, year);
}

export function clampDay(parts: DateParts): DateParts {
  const maxDay = daysInMonth(parts.month, parts.year);
  return { ...parts, day: Math.min(parts.day, maxDay) };
}

export function getMonthNames(lang: Language = 'en'): string[] {
  const locale = getIntlLocale(lang);
  return Array.from({ length: 12 }, (_, month) =>
    new Intl.DateTimeFormat(locale, { month: 'long' }).format(new Date(2024, month, 1)),
  );
}

export function formatDateParts(parts: DateParts, lang: Language = 'en'): string {
  if (lang === 'en') {
    return `${MONTHS[parts.month - 1]} ${parts.day}, ${parts.year}`;
  }
  const locale = getIntlLocale(lang);
  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(toDate(parts));
}

export function getWeekday(parts: DateParts, lang: Language = 'en'): string {
  if (lang === 'en') {
    return WEEKDAYS[toDate(parts).getDay()];
  }
  const locale = getIntlLocale(lang);
  return new Intl.DateTimeFormat(locale, { weekday: 'long' }).format(toDate(parts));
}

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function formatNumber(value: number): string {
  return value.toLocaleString('en-US');
}
