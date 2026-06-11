export interface DateParts {
  month: number;
  day: number;
  year: number;
}

export interface TimeParts {
  hour: number;
  minute: number;
  second?: number;
}

export interface DateTimeParts extends DateParts, TimeParts {}

export interface AgeBreakdown {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  totalMonths: number;
  remainingDaysAfterMonths: number;
  totalWeeks: number;
  remainingDaysAfterWeeks: number;
  totalHours: number;
  totalMinutes: number;
  totalSeconds: number;
  leapYearsLived: number;
}

export interface AgeResult {
  dob: DateParts;
  target: DateParts;
  breakdown: AgeBreakdown;
  dobWeekday: string;
  targetWeekday: string;
  westernZodiac: string;
  chineseZodiac: string;
  nextBirthday: {
    date: Date;
    daysUntil: number;
    turningAge: number;
  };
  calculatedAt: string;
}

export interface PreciseAgeResult extends AgeResult {
  dobTime?: TimeParts;
  targetTime?: TimeParts;
  preciseSeconds: number;
  decimalYears: number;
}

export interface SavedCalculation {
  id: string;
  label: string;
  result: AgeResult;
}

export type AppMode = 'single' | 'compare' | 'anniversary' | 'pregnancy' | 'school';

export type AnniversaryType = 'wedding' | 'work' | 'custom';

export type CountryCode = 'IN' | 'US' | 'UK';

export interface PersonEntry {
  id: string;
  name: string;
  dob: DateParts;
}

export interface AgeGapResult {
  years: number;
  months: number;
  days: number;
  totalDays: number;
  olderPersonIndex: number;
}

export interface MultiComparisonResult {
  target: DateParts;
  people: AgeResult[];
  gaps: { olderIndex: number; youngerIndex: number; gap: AgeGapResult }[];
}

export interface ComparisonResult {
  target: DateParts;
  people: [AgeResult, AgeResult];
  gap: AgeGapResult;
}

export interface EligibilityRule {
  label: string;
  minAge: number;
  eligible: boolean;
}

export interface SchoolAdmissionResult {
  ageOnCutoff: AgeBreakdown;
  cutoffDate: DateParts;
  eligible: boolean;
  gradeSuggestion: string;
  dobAfterCutoff?: boolean;
}

export interface PregnancyResult {
  weeks: number;
  days: number;
  trimester: 1 | 2 | 3;
  dueDate: DateParts;
  daysRemaining: number;
}

export interface Achievement {
  id: string;
  icon: string;
  title: string;
  description: string;
  unlocked: boolean;
}

export interface SavedReminder {
  id: string;
  title: string;
  date: DateParts;
  daysBefore: number;
}
