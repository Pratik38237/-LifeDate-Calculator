import type { AgeBreakdown, DateParts, SchoolAdmissionResult } from '../types';
import { toDate } from './dateHelpers';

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

  const totalDays = Math.floor((end.getTime() - start.getTime()) / (24 * 60 * 60 * 1000));

  return {
    years,
    months,
    days,
    totalDays,
    totalMonths: years * 12 + months,
    remainingDaysAfterMonths: days,
    totalWeeks: Math.floor(totalDays / 7),
    remainingDaysAfterWeeks: totalDays % 7,
    totalHours: totalDays * 24,
    totalMinutes: totalDays * 24 * 60,
    totalSeconds: totalDays * 24 * 60 * 60,
    leapYearsLived: 0,
  };
}

const ZERO_BREAKDOWN: AgeBreakdown = {
  years: 0,
  months: 0,
  days: 0,
  totalDays: 0,
  totalMonths: 0,
  remainingDaysAfterMonths: 0,
  totalWeeks: 0,
  remainingDaysAfterWeeks: 0,
  totalHours: 0,
  totalMinutes: 0,
  totalSeconds: 0,
  leapYearsLived: 0,
};

export function calculateSchoolAdmission(
  dob: DateParts,
  admissionYear: number,
): SchoolAdmissionResult {
  const cutoffDate: DateParts = { month: 3, day: 31, year: admissionYear };
  const dobDate = toDate(dob);
  const cutoff = toDate(cutoffDate);

  if (dobDate > cutoff) {
    return {
      ageOnCutoff: ZERO_BREAKDOWN,
      cutoffDate,
      eligible: false,
      gradeSuggestion: 'Not yet eligible for Class 1',
      dobAfterCutoff: true,
    };
  }

  const ageOnCutoff = breakdownBetween(dobDate, cutoff);

  const minAge = 6;
  const eligible =
    ageOnCutoff.years > minAge ||
    (ageOnCutoff.years === minAge && ageOnCutoff.months === 0 && ageOnCutoff.days >= 0);

  const gradeSuggestion = eligible
    ? `Class ${Math.min(12, Math.max(1, ageOnCutoff.years - 5))}`
    : 'Not yet eligible for Class 1';

  return { ageOnCutoff, cutoffDate, eligible, gradeSuggestion, dobAfterCutoff: false };
}
