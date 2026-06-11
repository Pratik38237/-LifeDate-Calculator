import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { getMilestones } from '../utils/milestones';

interface CountdownWidgetsProps {
  result: AgeResult;
  retirementDays?: number | null;
}

export function CountdownWidgets({ result, retirementDays }: CountdownWidgetsProps) {
  const { t } = useLanguage();
  const upcoming = getMilestones(result.dob, result.target)
    .filter((m) => m.status === 'upcoming')
    .slice(0, 3);

  const items = [
    {
      label: t('nextBirthday'),
      value:
        result.nextBirthday.daysUntil === 0
          ? t('todayExclaim')
          : `${result.nextBirthday.daysUntil} ${t('days')}`,
      icon: '🎂',
    },
    ...upcoming.map((m) => ({
      label: m.label,
      value: `${m.offsetDays} ${t('days')}`,
      icon: '🎯',
    })),
  ];

  if (retirementDays != null && retirementDays > 0) {
    items.push({
      label: t('retirement'),
      value: `${retirementDays} ${t('days')}`,
      icon: '🏖️',
    });
  }

  return (
    <section className="countdown-widgets">
      {items.slice(0, 4).map((item) => (
        <article key={item.label} className="countdown-widget">
          <span className="countdown-widget__icon">{item.icon}</span>
          <span className="countdown-widget__label">{item.label}</span>
          <strong className="countdown-widget__value">{item.value}</strong>
        </article>
      ))}
    </section>
  );
}
