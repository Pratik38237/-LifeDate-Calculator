import { useLanguage } from '../i18n/LanguageContext';
import { useSettings } from '../context/SettingsContext';

export function TimezonePanel() {
  const { t } = useLanguage();
  const { timezone, setTimezone } = useSettings();
  const zones = Intl.supportedValuesOf('timeZone').slice(0, 80);

  return (
    <section className="insight-panel premium-card">
      <h3>🌍 {t('timezoneTitle')}</h3>
      <select
        className="person-field__name-input"
        value={timezone}
        onChange={(e) => setTimezone(e.target.value)}
      >
        {zones.map((z) => (
          <option key={z} value={z}>
            {z}
          </option>
        ))}
      </select>
      <p className="insight-disclaimer">
        {t('currentTime')}: {new Date().toLocaleString(undefined, { timeZone: timezone })}
      </p>
    </section>
  );
}
