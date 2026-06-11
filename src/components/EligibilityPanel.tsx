import { useLanguage } from '../i18n/LanguageContext';
import type { CountryCode, EligibilityRule } from '../types';

interface EligibilityPanelProps {
  rules: EligibilityRule[];
  country: CountryCode;
}

export function EligibilityPanel({ rules, country }: EligibilityPanelProps) {
  const { t } = useLanguage();

  return (
    <section className="insight-panel premium-card">
      <h3>✅ {t('eligibilityTitle')} ({country})</h3>
      <ul className="insight-list">
        {rules.map((rule) => (
          <li key={rule.label} className={rule.eligible ? 'insight-list__yes' : 'insight-list__no'}>
            <span>{rule.eligible ? '✓' : '○'}</span>
            <span>{rule.label}</span>
            <small>{rule.minAge}+</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
