import type { AgeBreakdown, CountryCode, EligibilityRule } from '../types';

const RULES: Record<CountryCode, { label: string; minAge: number }[]> = {
  IN: [
    { label: 'Vote in elections', minAge: 18 },
    { label: 'Driving license (learner)', minAge: 16 },
    { label: 'Full driving license', minAge: 18 },
    { label: 'Legal adulthood', minAge: 18 },
    { label: 'Senior citizen benefits', minAge: 60 },
  ],
  US: [
    { label: 'Drive (most states)', minAge: 16 },
    { label: 'Vote', minAge: 18 },
    { label: 'Legal drinking', minAge: 21 },
    { label: 'Medicare eligibility', minAge: 65 },
  ],
  UK: [
    { label: 'Leave school', minAge: 16 },
    { label: 'Drive a car', minAge: 17 },
    { label: 'Vote', minAge: 18 },
    { label: 'Legal drinking', minAge: 18 },
    { label: 'State pension', minAge: 66 },
  ],
};

export function getEligibility(age: AgeBreakdown, country: CountryCode): EligibilityRule[] {
  return RULES[country].map((rule) => ({
    ...rule,
    eligible: age.years > rule.minAge || (age.years === rule.minAge && age.months >= 0),
  }));
}
