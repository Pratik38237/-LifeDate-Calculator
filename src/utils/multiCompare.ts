import type { AgeGapResult, AgeResult, DateParts, MultiComparisonResult, PersonEntry } from '../types';
import { calculateAge } from './ageCalculator';
import { toDate } from './dateHelpers';

function gapBetween(older: DateParts, younger: DateParts): AgeGapResult {
  const base = calculateAge(older, younger);
  return {
    years: base.breakdown.years,
    months: base.breakdown.months,
    days: base.breakdown.days,
    totalDays: base.breakdown.totalDays,
    olderPersonIndex: 0,
  };
}

export function compareMultiplePeople(
  people: PersonEntry[],
  target: DateParts,
): MultiComparisonResult {
  const results: AgeResult[] = people.map((p) => calculateAge(p.dob, target));
  const gaps: MultiComparisonResult['gaps'] = [];

  for (let i = 0; i < people.length; i++) {
    for (let j = i + 1; j < people.length; j++) {
      const dateI = toDate(people[i].dob);
      const dateJ = toDate(people[j].dob);
      const olderIndex = dateI <= dateJ ? i : j;
      const youngerIndex = olderIndex === i ? j : i;
      gaps.push({
        olderIndex,
        youngerIndex,
        gap: gapBetween(people[olderIndex].dob, people[youngerIndex].dob),
      });
    }
  }

  return { target, people: results, gaps };
}
