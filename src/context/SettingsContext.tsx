import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { CountryCode } from '../types';

interface SettingsContextValue {
  country: CountryCode;
  setCountry: (c: CountryCode) => void;
  timezone: string;
  setTimezone: (tz: string) => void;
  useTimeOfBirth: boolean;
  setUseTimeOfBirth: (v: boolean) => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useLocalStorage<CountryCode>('age-calc-country', 'IN');
  const [timezone, setTimezone] = useLocalStorage(
    'age-calc-timezone',
    Intl.DateTimeFormat().resolvedOptions().timeZone,
  );
  const [useTimeOfBirth, setUseTimeOfBirth] = useLocalStorage('age-calc-use-time', false);

  return (
    <SettingsContext.Provider
      value={{
        country,
        setCountry,
        timezone,
        setTimezone,
        useTimeOfBirth,
        setUseTimeOfBirth,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
