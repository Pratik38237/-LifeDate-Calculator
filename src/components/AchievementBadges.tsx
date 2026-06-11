import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { getAchievements } from '../utils/achievements';

interface AchievementBadgesProps {
  result: AgeResult;
}

export function AchievementBadges({ result }: AchievementBadgesProps) {
  const { t } = useLanguage();
  const achievements = getAchievements(result);
  const unlocked = achievements.filter((a) => a.unlocked);

  return (
    <section className="achievements premium-card">
      <h3>🏆 {t('achievements')} ({unlocked.length}/{achievements.length})</h3>
      <div className="achievements__grid">
        {achievements.map((a) => (
          <article
            key={a.id}
            className={`achievement-badge${a.unlocked ? ' achievement-badge--unlocked' : ''}`}
            title={a.description}
          >
            <span className="achievement-badge__icon">{a.icon}</span>
            <strong>{a.title}</strong>
            <small>{a.description}</small>
          </article>
        ))}
      </div>
    </section>
  );
}
