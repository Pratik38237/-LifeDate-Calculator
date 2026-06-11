import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../i18n/LanguageContext';

function isPageScrollable(): boolean {
  return document.documentElement.scrollHeight > window.innerHeight + 80;
}

export function ScrollNavButtons() {
  const { t } = useLanguage();
  const location = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(isPageScrollable());

    update();
    const timer = window.setTimeout(update, 150);
    window.addEventListener('resize', update);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('resize', update);
    };
  }, [location.pathname]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToEnd = () => {
    document.getElementById('page-end')?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  };

  if (!visible) return null;

  return (
    <div className="scroll-nav" role="group" aria-label={t('scrollNav')}>
      <button
        type="button"
        className="scroll-nav__btn"
        onClick={scrollToTop}
        aria-label={t('scrollToTop')}
        title={t('scrollToTop')}
      >
        ↑
      </button>
      <button
        type="button"
        className="scroll-nav__btn"
        onClick={scrollToEnd}
        aria-label={t('scrollToEnd')}
        title={t('scrollToEnd')}
      >
        ↓
      </button>
    </div>
  );
}
