import type { DateParts } from '../types';

const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu',
  'Pushya', 'Ashlesha', 'Magha', 'Purva Phalguni', 'Uttara Phalguni', 'Hasta',
  'Chitra', 'Swati', 'Vishakha', 'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha',
  'Uttara Ashadha', 'Shravana', 'Dhanishta', 'Shatabhisha', 'Purva Bhadrapada',
  'Uttara Bhadrapada', 'Revati',
];

// Simplified approximation for UX (not astronomical precision)
export function getNakshatra(parts: DateParts): { nakshatra: string; rashi: string } {
  const dayOfYear = Math.floor(
    (new Date(parts.year, parts.month - 1, parts.day).getTime() -
      new Date(parts.year, 0, 0).getTime()) /
      (24 * 60 * 60 * 1000),
  );
  const index = (dayOfYear + parts.year) % NAKSHATRAS.length;
  const rashis = [
    'Mesha', 'Vrishabha', 'Mithuna', 'Karka', 'Simha', 'Kanya',
    'Tula', 'Vrishchika', 'Dhanu', 'Makara', 'Kumbha', 'Meena',
  ];
  return {
    nakshatra: NAKSHATRAS[index],
    rashi: rashis[parts.month % 12],
  };
}
