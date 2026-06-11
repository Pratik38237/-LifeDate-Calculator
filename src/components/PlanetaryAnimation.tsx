import { useLanguage } from '../i18n/LanguageContext';
import { getPlanetaryAges } from '../utils/funFacts';

interface PlanetaryAnimationProps {
  totalDays: number;
}

const PLANET_COLORS: Record<string, string> = {
  Mercury: '#b45309',
  Venus: '#ea580c',
  Mars: '#dc2626',
  Jupiter: '#d97706',
  Saturn: '#ca8a04',
};

export function PlanetaryAnimation({ totalDays }: PlanetaryAnimationProps) {
  const { t } = useLanguage();
  const ages = getPlanetaryAges(totalDays);
  const maxAge = Math.max(...ages.map((a) => a.years), 1);

  return (
    <section className="planetary-animation premium-card">
      <h3>🪐 {t('planetaryAges')}</h3>
      <div className="planetary-animation__orbits">
        {ages.map(({ planet, years }) => (
          <div key={planet} className="planetary-animation__row">
            <span className="planetary-animation__planet" style={{ color: PLANET_COLORS[planet] }}>
              ●
            </span>
            <span className="planetary-animation__name">{planet}</span>
            <div className="planetary-animation__bar-wrap">
              <div
                className="planetary-animation__bar"
                style={{
                  width: `${(years / maxAge) * 100}%`,
                  background: PLANET_COLORS[planet],
                }}
              />
            </div>
            <strong>{years} {t('years')}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
