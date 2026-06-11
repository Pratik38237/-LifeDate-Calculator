import { useSettings } from '../context/SettingsContext';
import type { CountryCode } from '../types';

const COUNTRIES: { code: CountryCode; label: string }[] = [
  { code: 'IN', label: '🇮🇳 India' },
  { code: 'US', label: '🇺🇸 USA' },
  { code: 'UK', label: '🇬🇧 UK' },
];

export function CountrySelector() {
  const { country, setCountry } = useSettings();

  return (
    <div className="country-selector">
      <select
        value={country}
        onChange={(e) => setCountry(e.target.value as CountryCode)}
        aria-label="Country for eligibility rules"
      >
        {COUNTRIES.map((c) => (
          <option key={c.code} value={c.code}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}
