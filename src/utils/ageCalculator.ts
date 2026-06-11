import type { AgeBreakdown, AgeGapResult, AgeResult, ComparisonResult, DateParts } from '../types';
import {
  formatDateParts,
  getWeekday,
  isLeapYear,
  isValidDateParts,
  toDate,
} from './dateHelpers';
import { getChineseZodiac, getWesternZodiac } from './zodiac';

const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;
const MINUTES_PER_HOUR = 60;
const HOURS_PER_DAY = 24;

function countLeapYearsLived(dob: Date, target: Date): number {
  let count = 0;
  for (let year = dob.getFullYear(); year <= target.getFullYear(); year++) {
    if (!isLeapYear(year)) continue;

    const leapDay = new Date(year, 1, 29);
    if (leapDay >= dob && leapDay <= target) {
      count++;
    }
  }
  return count;
}

export function computeBreakdown(dob: Date, target: Date): AgeBreakdown {
  let years = target.getFullYear() - dob.getFullYear();
  let months = target.getMonth() - dob.getMonth();
  let days = target.getDate() - dob.getDate();

  if (days < 0) {
    months -= 1;
    days += new Date(target.getFullYear(), target.getMonth(), 0).getDate();
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  const totalMs = target.getTime() - dob.getTime();
  const totalSeconds = Math.floor(totalMs / MS_PER_SECOND);
  const totalMinutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const totalHours = Math.floor(totalMinutes / MINUTES_PER_HOUR);
  const totalDays = Math.floor(totalHours / HOURS_PER_DAY);
  const totalMonths = years * 12 + months;
  const totalWeeks = Math.floor(totalDays / 7);

  return {
    years,
    months,
    days,
    totalDays,
    totalMonths,
    remainingDaysAfterMonths: days,
    totalWeeks,
    remainingDaysAfterWeeks: totalDays % 7,
    totalHours,
    totalMinutes,
    totalSeconds,
    leapYearsLived: countLeapYearsLived(dob, target),
  };
}

function computeNextBirthday(dob: DateParts, target: Date) {
  let nextBirthday = new Date(target.getFullYear(), dob.month - 1, dob.day);

  if (nextBirthday < target) {
    nextBirthday = new Date(target.getFullYear() + 1, dob.month - 1, dob.day);
  }

  const msPerDay =
    HOURS_PER_DAY * MINUTES_PER_HOUR * SECONDS_PER_MINUTE * MS_PER_SECOND;
  const daysUntil = Math.round(
    (nextBirthday.getTime() - target.getTime()) / msPerDay,
  );

  return {
    date: nextBirthday,
    daysUntil,
    turningAge: nextBirthday.getFullYear() - dob.year,
  };
}

export function calculateAge(dobParts: DateParts, targetParts: DateParts): AgeResult {
  if (!isValidDateParts(dobParts)) {
    throw new Error('Please enter a valid date of birth.');
  }

  if (!isValidDateParts(targetParts)) {
    throw new Error('Please enter a valid target date.');
  }

  const dob = toDate(dobParts);
  const target = toDate(targetParts);

  if (target < dob) {
    throw new Error('The target date must be on or after the date of birth.');
  }

  const breakdown = computeBreakdown(dob, target);

  return {
    dob: dobParts,
    target: targetParts,
    breakdown,
    dobWeekday: getWeekday(dobParts),
    targetWeekday: getWeekday(targetParts),
    westernZodiac: getWesternZodiac(dobParts),
    chineseZodiac: getChineseZodiac(dobParts),
    nextBirthday: computeNextBirthday(dobParts, target),
    calculatedAt: new Date().toISOString(),
  };
}

export function calculateAgeGap(dobA: DateParts, dobB: DateParts): AgeGapResult {
  const dateA = toDate(dobA);
  const dateB = toDate(dobB);

  if (dateA.getTime() === dateB.getTime()) {
    return { years: 0, months: 0, days: 0, totalDays: 0, olderPersonIndex: 0 };
  }

  const olderIsA = dateA < dateB;
  const olderDob = olderIsA ? dateA : dateB;
  const youngerDob = olderIsA ? dateB : dateA;
  const breakdown = computeBreakdown(olderDob, youngerDob);

  return {
    years: breakdown.years,
    months: breakdown.months,
    days: breakdown.days,
    totalDays: breakdown.totalDays,
    olderPersonIndex: olderIsA ? 0 : 1,
  };
}

export function compareAges(
  personA: DateParts,
  personB: DateParts,
  targetParts: DateParts,
): ComparisonResult {
  const resultA = calculateAge(personA, targetParts);
  const resultB = calculateAge(personB, targetParts);

  return {
    target: targetParts,
    people: [resultA, resultB],
    gap: calculateAgeGap(personA, personB),
  };
}

export function formatComparisonText(
  names: [string, string],
  comparison: ComparisonResult,
): string {
  const [nameA, nameB] = names;
  const [resultA, resultB] = comparison.people;
  const { gap } = comparison;
  const olderName = gap.olderPersonIndex === 0 ? nameA : nameB;
  const youngerName = gap.olderPersonIndex === 0 ? nameB : nameA;

  const lines = [
    'Age Comparison Result',
    `As of: ${formatDateParts(comparison.target)}`,
    '',
    `${nameA}: ${resultA.breakdown.years}y ${resultA.breakdown.months}m ${resultA.breakdown.days}d`,
    `${nameB}: ${resultB.breakdown.years}y ${resultB.breakdown.months}m ${resultB.breakdown.days}d`,
    '',
    gap.totalDays === 0
      ? 'Both were born on the same day.'
      : `${olderName} is ${gap.years} years ${gap.months} months ${gap.days} days older than ${youngerName}.`,
  ];

  return lines.join('\n');
}

export function formatAgeResultText(result: AgeResult): string {
  const { breakdown: b, dob, target } = result;
  const lines = [
    `LifeDate Calculator Result`,
    `Date of Birth: ${formatDateParts(dob)} (${result.dobWeekday})`,
    `Age at: ${formatDateParts(target)} (${result.targetWeekday})`,
  '',
    `${b.years} years ${b.months} months ${b.days} days`,
    `or ${b.totalMonths} months ${b.remainingDaysAfterMonths} days`,
    `or ${b.totalWeeks} weeks ${b.remainingDaysAfterWeeks} days`,
    `or ${b.totalDays.toLocaleString('en-US')} days`,
    `or ${b.totalHours.toLocaleString('en-US')} hours`,
    `or ${b.totalMinutes.toLocaleString('en-US')} minutes`,
    `or ${b.totalSeconds.toLocaleString('en-US')} seconds`,
  '',
    `Next birthday in ${result.nextBirthday.daysUntil} days (turning ${result.nextBirthday.turningAge})`,
    `Zodiac: ${result.westernZodiac} | Chinese: ${result.chineseZodiac}`,
    `Leap years lived: ${b.leapYearsLived}`,
  ];

  return lines.join('\n');
}
