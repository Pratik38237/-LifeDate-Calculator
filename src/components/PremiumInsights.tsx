import { useSettings } from '../context/SettingsContext';
import type { AgeResult, PreciseAgeResult } from '../types';
import { getFamousBirthdays } from '../data/famousBirthdays';
import { getHistoricalEvent } from '../data/historicalEvents';
import { countBusinessDays } from '../utils/businessDays';
import { getEligibility } from '../utils/eligibility';
import { getNakshatra } from '../utils/nakshatra';
import { BusinessDaysPanel } from './BusinessDaysPanel';
import { EligibilityPanel } from './EligibilityPanel';
import { FamousBirthdaysPanel } from './FamousBirthdaysPanel';
import { HistoricalEventsPanel } from './HistoricalEventsPanel';
import { NakshatraPanel } from './NakshatraPanel';

interface PremiumInsightsProps {
  result: AgeResult | PreciseAgeResult;
}

export function PremiumInsights({ result }: PremiumInsightsProps) {
  const { country } = useSettings();
  const famous = getFamousBirthdays(result.dob.month, result.dob.day);
  const historical = getHistoricalEvent(result.dob.year);
  const eligibility = getEligibility(result.breakdown, country);
  const business = countBusinessDays(result.dob, result.target, country);
  const nakshatra = getNakshatra(result.dob);

  return (
    <div className="premium-insights">
      <EligibilityPanel rules={eligibility} country={country} />
      <BusinessDaysPanel businessDays={business.businessDays} holidays={business.holidays} />
      <NakshatraPanel nakshatra={nakshatra.nakshatra} rashi={nakshatra.rashi} />
      {famous.length > 0 && <FamousBirthdaysPanel names={famous} />}
      {historical && <HistoricalEventsPanel event={historical} year={result.dob.year} />}
    </div>
  );
}
