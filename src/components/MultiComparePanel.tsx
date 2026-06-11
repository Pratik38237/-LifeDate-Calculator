import { useLanguage } from '../i18n/LanguageContext';
import type { MultiComparisonResult, PersonEntry } from '../types';
import { formatDateParts } from '../utils/dateHelpers';
import { MiniCalendar } from './MiniCalendar';

interface MultiComparePanelProps {
  people: PersonEntry[];
  comparison: MultiComparisonResult;
}

export function MultiComparePanel({ people, comparison }: MultiComparePanelProps) {
  const { t, language } = useLanguage();

  return (
    <section className="multi-compare premium-card">
      <h3>👨‍👩‍👧‍👦 {t('familyCompare')} ({people.length})</h3>
      <div className="multi-compare__grid">
        {comparison.people.map((person, i) => (
          <article key={people[i].id} className="comparison-card">
            <h4>{people[i].name}</h4>
            <p className="comparison-card__age">
              {person.breakdown.years} {t('years')} {person.breakdown.months} {t('months')}{' '}
              {person.breakdown.days} {t('days')}
            </p>
            <MiniCalendar date={person.dob} caption={t('dob')} />
          </article>
        ))}
      </div>
      <div className="multi-compare__gaps">
        <h4>{t('ageGaps')}</h4>
        <ul>
          {comparison.gaps.map((g) => (
            <li key={`${g.olderIndex}-${g.youngerIndex}`}>
              <strong>{people[g.olderIndex].name}</strong> is {g.gap.years}y {g.gap.months}m{' '}
              {g.gap.days}d older than <strong>{people[g.youngerIndex].name}</strong>
            </li>
          ))}
        </ul>
      </div>
      <p className="insight-disclaimer">
        As of {formatDateParts(comparison.target, language)}
      </p>
    </section>
  );
}
