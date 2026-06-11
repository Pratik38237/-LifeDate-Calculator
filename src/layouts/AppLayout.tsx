import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { CountrySelector } from '../components/CountrySelector';
import { LanguageSwitcher } from '../components/LanguageSwitcher';
import { ScrollNavButtons } from '../components/ScrollNavButtons';
import { SectionHero } from '../components/SectionHero';
import { SECTIONS } from '../config/sections';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useLanguage } from '../i18n/LanguageContext';
import '../App.css';

export function AppLayout() {
  const { t, language } = useLanguage();
  const location = useLocation();
  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('age-calculator-theme', 'light');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    setSidebarOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSidebarOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useKeyboardShortcuts({
    onToggleTheme: () => setTheme(theme === 'light' ? 'dark' : 'light'),
    onFocusForm: () => document.getElementById('main-form')?.scrollIntoView({ behavior: 'smooth' }),
  });

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t('skipToContent')}
      </a>

      <header className="app-header-fixed">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setSidebarOpen(true)}
          aria-label={t('openMenu')}
          aria-expanded={sidebarOpen}
          aria-controls="app-sidebar"
        >
          <span className="sidebar-toggle__bar" />
          <span className="sidebar-toggle__bar" />
          <span className="sidebar-toggle__bar" />
        </button>
        <div className="app-header-fixed__brand">
          <h1>{t('appTitle')}</h1>
        </div>
        <button
          type="button"
          className="theme-toggle theme-toggle--header"
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          aria-label={theme === 'light' ? t('themeLight') : t('themeDark')}
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </header>

      <button
        type="button"
        className={`sidebar-overlay${sidebarOpen ? ' sidebar-overlay--visible' : ''}`}
        onClick={() => setSidebarOpen(false)}
        aria-label={t('closeMenu')}
        tabIndex={sidebarOpen ? 0 : -1}
      />

      <aside
        id="app-sidebar"
        className={`app-sidebar${sidebarOpen ? ' app-sidebar--open' : ''}`}
        aria-hidden={!sidebarOpen}
      >
        <div className="app-sidebar__top">
          <div>
            <p className="app-sidebar__title">{t('appTitle')}</p>
            <p className="app-sidebar__subtitle">{t('appSubtitle')}</p>
          </div>
          <button
            type="button"
            className="sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label={t('closeMenu')}
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {SECTIONS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `sidebar-nav__link${isActive ? ' sidebar-nav__link--active' : ''}`
              }
              end={item.path === '/'}
              onClick={() => setSidebarOpen(false)}
            >
              {t(item.titleKey)}
            </NavLink>
          ))}
        </nav>

        <div className="app-sidebar__settings">
          <CountrySelector />
          <LanguageSwitcher />
        </div>
      </aside>

      <div className="app">
        <div id="main-content">
          <SectionHero />
          <Outlet />
        </div>

        <footer id="page-end" className="app__footer">
          <p>{t('appFooter')}</p>
          <p className="app__shortcuts" key={language}>
            {t('shortcuts')}
          </p>
        </footer>
      </div>

      <ScrollNavButtons />
    </div>
  );
}
