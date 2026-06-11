import type { DateParts, PreciseAgeResult, TimeParts } from '../types';
import { calculateAge, computeBreakdown } from './ageCalculator';

const MS_PER_SECOND = 1000;

export function toDateTime(parts: DateParts, time: TimeParts = { hour: 0, minute: 0, second: 0 }): Date {
  return new Date(parts.year, parts.month - 1, parts.day, time.hour, time.minute, time.second ?? 0, 0);
}

export function calculatePreciseAge(
  dob: DateParts,
  target: DateParts,
  dobTime?: TimeParts,
  targetTime?: TimeParts,
): PreciseAgeResult {
  const start = toDateTime(dob, dobTime);
  const end = toDateTime(target, targetTime);

  if (end < start) {
    throw new Error('The target date must be on or after the date of birth.');
  }

  const base = calculateAge(dob, target);
  const preciseSeconds = Math.max(0, Math.floor((end.getTime() - start.getTime()) / MS_PER_SECOND));
  const decimalYears = preciseSeconds / (365.2425 * 24 * 60 * 60);
  const hasTime = dobTime !== undefined || targetTime !== undefined;

  return {
    ...base,
    breakdown: hasTime ? computeBreakdown(start, end) : base.breakdown,
    dobTime,
    targetTime,
    preciseSeconds,
    decimalYears: Math.round(decimalYears * 1000000) / 1000000,
  };
}
