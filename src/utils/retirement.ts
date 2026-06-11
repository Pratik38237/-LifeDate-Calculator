import type { AgeBreakdown, DateParts } from '../types';
import { formatDateParts, toDate } from './dateHelpers';

export interface RetirementResult {
  retirementAge: number;
  retirementDate: DateParts;
  status: 'pending' | 'retired';
  remaining?: AgeBreakdown;
  timeSinceRetirement?: AgeBreakdown;
}

function breakdownBetween(start: Date, end: Date): AgeBreakdown {
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalMs = end.getTime() - start.getTime();
  const totalSeconds = Math.floor(totalMs / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const totalDays = Math.floor(totalHours / 24);

  return {
    years,
    months,
    days,
    totalDays,
    totalMonths: years * 12 + months,
    remainingDaysAfterMonths: days,
    totalWeeks: Math.floor(totalDays / 7),
    remainingDaysAfterWeeks: totalDays % 7,
    totalHours,
    totalMinutes,
    totalSeconds,
    leapYearsLived: 0,
  };
}

export function calculateRetirement(
  dob: DateParts,
  asOf: DateParts,
  retirementAge: number,
): RetirementResult {
  const retirementDate: DateParts = {
    month: dob.month,
    day: dob.day,
    year: dob.year + retirementAge,
  };

  const asOfDate = toDate(asOf);
  const retireDate = toDate(retirementDate);

  if (asOfDate >= retireDate) {
    return {
      retirementAge,
      retirementDate,
      status: 'retired',
      timeSinceRetirement: breakdownBetween(retireDate, asOfDate),
    };
  }

  return {
    retirementAge,
    retirementDate,
    status: 'pending',
    remaining: breakdownBetween(asOfDate, retireDate),
  };
}

export function formatRetirementSummary(result: RetirementResult): string {
  if (result.status === 'retired' && result.timeSinceRetirement) {
    const b = result.timeSinceRetirement;
    return `Retired on ${formatDateParts(result.retirementDate)} — ${b.years}y ${b.months}m ${b.days}d ago`;
  }

  if (result.remaining) {
    const b = result.remaining;
    return `Retires on ${formatDateParts(result.retirementDate)} — ${b.years}y ${b.months}m ${b.days}d remaining`;
  }

  return '';
}
