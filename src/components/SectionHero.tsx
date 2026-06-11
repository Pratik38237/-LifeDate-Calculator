import { useLocation } from 'react-router-dom';
import { getSectionByPath } from '../config/sections';
import { useLanguage } from '../i18n/LanguageContext';
import { SectionHeroArt } from './SectionHeroArt';

export function SectionHero() {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const section = getSectionByPath(pathname);

  return (
    <section
      key={pathname}
      className={`section-hero section-hero--${section.id}`}
      aria-labelledby="section-hero-title"
    >
      <div className="section-hero__glow" aria-hidden="true" />
      <div className="section-hero__content">
        <div className="section-hero__text">
          <p className="section-hero__badge">{t('currentlyViewing')}</p>
          <h2 id="section-hero-title" className="section-hero__title">
            {t(section.titleKey)}
          </h2>
          <p className="section-hero__desc">{t(section.descKey)}</p>
        </div>
        <div className="section-hero__art-wrap" aria-hidden="true">
          <SectionHeroArt id={section.id} />
        </div>
      </div>
    </section>
  );
}
