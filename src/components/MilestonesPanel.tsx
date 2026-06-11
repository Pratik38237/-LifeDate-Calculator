import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { formatDateParts } from '../utils/dateHelpers';
import { formatMilestoneOffset, getMilestones } from '../utils/milestones';

interface MilestonesPanelProps {
  result: AgeResult;
}

export function MilestonesPanel({ result }: MilestonesPanelProps) {
  const { t, language } = useLanguage();
  const milestones = getMilestones(result.dob, result.target);
  const passed = milestones.filter((m) => m.status === 'passed' || m.status === 'today');
  const upcoming = milestones.filter((m) => m.status === 'upcoming').slice(0, 5);

  return (
    <section className="milestones-panel">
      <h3>{t('lifeMilestones')}</h3>

      {passed.length > 0 && (
        <div className="milestones-panel__section">
          <h4>{t('alreadyReached')}</h4>
          <ul>
            {passed.slice(-6).reverse().map((milestone) => (
              <li key={milestone.label} className="milestone milestone--passed">
                <span className="milestone__label">{milestone.label}</span>
                <span className="milestone__date">{formatDateParts(milestone.date, language)}</span>
                <span className="milestone__offset">{formatMilestoneOffset(milestone)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {upcoming.length > 0 && (
        <div className="milestones-panel__section">
          <h4>{t('comingUp')}</h4>
          <ul>
            {upcoming.map((milestone) => (
              <li key={milestone.label} className="milestone milestone--upcoming">
                <span className="milestone__label">{milestone.label}</span>
                <span className="milestone__date">{formatDateParts(milestone.date, language)}</span>
                <span className="milestone__offset">{formatMilestoneOffset(milestone)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
