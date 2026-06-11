import { useLanguage } from '../i18n/LanguageContext';
import type { AgeResult } from '../types';
import { formatNumber } from '../utils/dateHelpers';
import {
  countWeekdaysAndWeekends,
  formatLifeStat,
  getBirthFlower,
  getBirthstone,
  getGeneration,
  getLifeStats,
} from '../utils/funFacts';

interface FunFactsPanelProps {
  result: AgeResult;
}

export function FunFactsPanel({ result }: FunFactsPanelProps) {
  const { t } = useLanguage();
  const { breakdown, dob } = result;
  const weekdayStats = countWeekdaysAndWeekends(dob, result.target);
  const lifeStats = getLifeStats(breakdown.totalDays);

  return (
    <section className="fun-facts-panel">
      <h3>{t('funFacts')}</h3>
      <p className="fun-facts-panel__disclaimer">{t('funFactsDisclaimer')}</p>

      <div className="fun-facts-panel__grid">
        <article>
          <span className="fun-facts-panel__label">{t('generation')}</span>
          <strong>{getGeneration(dob.year)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('birthstone')}</span>
          <strong>{getBirthstone(dob.month)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('birthFlower')}</span>
          <strong>{getBirthFlower(dob.month)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('weekdaysLived')}</span>
          <strong>{formatNumber(weekdayStats.weekdays)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('weekendsLived')}</span>
          <strong>{formatNumber(weekdayStats.weekends)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('estHeartbeats')}</span>
          <strong>{formatLifeStat(lifeStats.heartbeats)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('estBreaths')}</span>
          <strong>{formatLifeStat(lifeStats.breaths)}</strong>
        </article>
        <article>
          <span className="fun-facts-panel__label">{t('estSleep')}</span>
          <strong>{formatLifeStat(lifeStats.sleepHours)} {t('hours')}</strong>
        </article>
      </div>
    </section>
  );
}
