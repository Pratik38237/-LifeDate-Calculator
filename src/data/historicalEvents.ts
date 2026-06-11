export const HISTORICAL_EVENTS: Record<number, string> = {
  1947: 'India gained independence',
  1969: 'Apollo 11 landed on the Moon',
  1989: 'World Wide Web invented',
  1991: 'Economic liberalization in India',
  2000: 'Y2K — new millennium',
  2008: 'First iPhone released globally',
  2011: 'India won Cricket World Cup',
  2020: 'COVID-19 pandemic began',
  2021: 'COVID-19 vaccines rolled out widely',
};

export function getHistoricalEvent(year: number): string | null {
  return HISTORICAL_EVENTS[year] ?? null;
}
