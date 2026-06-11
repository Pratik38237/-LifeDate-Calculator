import type { DateParts } from '../types';
import { formatDateParts, toDate } from './dateHelpers';

export interface Milestone {
  label: string;
  date: DateParts;
  status: 'passed' | 'upcoming' | 'today';
  offsetDays: number;
}

const BIRTHDAY_MILESTONES = [1, 5, 10, 13, 16, 18, 21, 30, 40, 50, 65, 75, 100];
const DAY_MILESTONES = [1000, 5000, 10000, 15000, 20000, 25000];

function addDays(dob: Date, days: number): Date {
  const result = new Date(dob);
  result.setDate(result.getDate() + days);
  return result;
}

function toDateParts(date: Date): DateParts {
  return {
    month: date.getMonth() + 1,
    day: date.getDate(),
    year: date.getFullYear(),
  };
}

function milestoneStatus(milestoneDate: Date, target: Date): Milestone['status'] {
  const msPerDay = 24 * 60 * 60 * 1000;
  const diff = Math.round((milestoneDate.getTime() - target.getTime()) / msPerDay);
  if (diff === 0) return 'today';
  return diff < 0 ? 'passed' : 'upcoming';
}

function buildMilestone(label: string, date: Date, target: Date): Milestone {
  const msPerDay = 24 * 60 * 60 * 1000;
  const offsetDays = Math.round((date.getTime() - target.getTime()) / msPerDay);
  const parts = toDateParts(date);

  return {
    label,
    date: parts,
    status: milestoneStatus(date, target),
    offsetDays,
  };
}

export function getMilestones(dob: DateParts, target: DateParts): Milestone[] {
  const dobDate = toDate(dob);
  const targetDate = toDate(target);
  const milestones: Milestone[] = [];

  for (const age of BIRTHDAY_MILESTONES) {
    const date = new Date(dob.year + age, dob.month - 1, dob.day);
    if (date >= dobDate) {
      milestones.push(buildMilestone(`${age}th birthday`, date, targetDate));
    }
  }

  for (const days of DAY_MILESTONES) {
    const date = addDays(dobDate, days);
    milestones.push(buildMilestone(`${days.toLocaleString('en-US')} days old`, date, targetDate));
  }

  const millionMinutesDate = addDays(dobDate, Math.ceil(1_000_000 / (24 * 60)));
  milestones.push(
    buildMilestone('1,000,000 minutes old', millionMinutesDate, targetDate),
  );

  return milestones.sort((a, b) => toDate(a.date).getTime() - toDate(b.date).getTime());
}

export function formatMilestoneOffset(milestone: Milestone): string {
  const days = Math.abs(milestone.offsetDays);
  if (milestone.status === 'today') return 'Today';
  if (milestone.status === 'passed') {
    return days === 0 ? 'Today' : `${days.toLocaleString('en-US')} days ago`;
  }
  return `in ${days.toLocaleString('en-US')} days`;
}

export function getBirthdayOnAge(dob: DateParts, age: number): DateParts {
  return toDateParts(new Date(dob.year + age, dob.month - 1, dob.day));
}

export function getEndOfYear(year: number): DateParts {
  return { month: 12, day: 31, year };
}

export function milestoneSummary(milestone: Milestone): string {
  return `${milestone.label} — ${formatDateParts(milestone.date)} (${formatMilestoneOffset(milestone)})`;
}
