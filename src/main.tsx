import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { SettingsProvider } from './context/SettingsContext';
import { LanguageProvider } from './i18n/LanguageContext';
import { router } from './router';
import './index.css';

function ThemeSync() {
  useEffect(() => {
    const theme = localStorage.getItem('age-calculator-theme')?.replace(/"/g, '') ?? 'light';
    document.documentElement.dataset.theme = theme;
  }, []);
  return null;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <SettingsProvider>
        <ThemeSync />
        <RouterProvider router={router} />
      </SettingsProvider>
    </LanguageProvider>
  </StrictMode>,
);
