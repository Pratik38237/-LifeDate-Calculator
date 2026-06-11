import type { DateParts, PregnancyResult } from '../types';
import { toDate } from './dateHelpers';

function addDays(date: Date, days: number): Date {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function toParts(date: Date): DateParts {
  return { month: date.getMonth() + 1, day: date.getDate(), year: date.getFullYear() };
}

export function calculatePregnancyFromLmp(lmp: DateParts, asOf: DateParts): PregnancyResult {
  const lmpDate = toDate(lmp);
  const asOfDate = toDate(asOf);
  const totalDays = Math.floor((asOfDate.getTime() - lmpDate.getTime()) / (24 * 60 * 60 * 1000));
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;
  const dueDate = addDays(lmpDate, 280);
  const daysRemaining = Math.max(0, Math.floor((dueDate.getTime() - asOfDate.getTime()) / (24 * 60 * 60 * 1000)));

  let trimester: 1 | 2 | 3 = 1;
  if (weeks >= 28) trimester = 3;
  else if (weeks >= 13) trimester = 2;

  return { weeks, days, trimester, dueDate: toParts(dueDate), daysRemaining };
}
