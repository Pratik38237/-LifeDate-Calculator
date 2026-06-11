import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { getMilestones } from '../utils/milestones';
import { toDate } from '../utils/dateHelpers';

interface LifeTimelineChartProps {
  result: AgeResult;
}

export function LifeTimelineChart({ result }: LifeTimelineChartProps) {
  const { t } = useLanguage();
  const start = toDate(result.dob).getTime();
  const end = toDate(result.target).getTime();
  const span = end - start || 1;
  const milestones = getMilestones(result.dob, result.target)
    .filter((m) => m.status === 'passed' || m.status === 'today')
    .slice(-8);

  return (
    <section className="timeline-chart premium-card">
      <h3>📊 {t('lifeTimeline')}</h3>
      <div className="timeline-chart__track" role="img" aria-label={t('lifeTimeline')}>
        <div className="timeline-chart__line" />
        <span className="timeline-chart__marker timeline-chart__marker--start" style={{ left: '0%' }}>
          <small>{t('birth')}</small>
        </span>
        {milestones.map((m) => {
          const pos = ((toDate(m.date).getTime() - start) / span) * 100;
          return (
            <span
              key={m.label}
              className="timeline-chart__marker"
              style={{ left: `${Math.min(98, Math.max(2, pos))}%` }}
              title={m.label}
            >
              <small>{m.label.split(' ')[0]}</small>
            </span>
          );
        })}
        <span className="timeline-chart__marker timeline-chart__marker--end" style={{ left: '100%' }}>
          <small>{t('now')}</small>
        </span>
      </div>
    </section>
  );
}
