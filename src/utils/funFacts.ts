import type { DateParts } from '../types';
import { formatNumber, toDate } from './dateHelpers';

export interface WeekdayStats {
  weekdays: number;
  weekends: number;
}

export interface LifeStats {
  heartbeats: number;
  breaths: number;
  sleepHours: number;
  steps: number;
}

export interface PlanetaryAge {
  planet: string;
  years: number;
}

const PLANETS = ['Mercury', 'Venus', 'Mars', 'Jupiter', 'Saturn'] as const;

const ORBITAL_PERIODS: Record<string, number> = {
  Mercury: 88,
  Venus: 225,
  Mars: 687,
  Jupiter: 4333,
  Saturn: 10759,
};

const BIRTHSTONES = [
  'Garnet',
  'Amethyst',
  'Aquamarine',
  'Diamond',
  'Emerald',
  'Pearl',
  'Ruby',
  'Peridot',
  'Sapphire',
  'Opal',
  'Topaz',
  'Turquoise',
];

const BIRTH_FLOWERS = [
  'Carnation',
  'Violet',
  'Daffodil',
  'Daisy',
  'Lily of the Valley',
  'Rose',
  'Larkspur',
  'Gladiolus',
  'Aster',
  'Marigold',
  'Chrysanthemum',
  'Narcissus',
];

export function getGeneration(year: number): string {
  if (year >= 2013) return 'Gen Alpha';
  if (year >= 1997) return 'Gen Z';
  if (year >= 1981) return 'Millennial';
  if (year >= 1965) return 'Gen X';
  if (year >= 1946) return 'Baby Boomer';
  if (year >= 1928) return 'Silent Generation';
  return 'Greatest Generation';
}

export function countWeekdaysAndWeekends(dob: DateParts, target: DateParts): WeekdayStats {
  const start = toDate(dob);
  const end = toDate(target);
  let weekdays = 0;
  let weekends = 0;

  const cursor = new Date(start);
  while (cursor <= end) {
    const day = cursor.getDay();
    if (day === 0 || day === 6) {
      weekends += 1;
    } else {
      weekdays += 1;
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return { weekdays, weekends };
}

export function getLifeStats(totalDays: number): LifeStats {
  return {
    heartbeats: Math.round(totalDays * 100_000),
    breaths: Math.round(totalDays * 20_000),
    sleepHours: Math.round(totalDays * 8),
    steps: Math.round(totalDays * 7_500),
  };
}

export function getPlanetaryAges(totalDays: number): PlanetaryAge[] {
  return PLANETS.map((planet) => ({
    planet,
    years: Math.round((totalDays / ORBITAL_PERIODS[planet]) * 10) / 10,
  }));
}

export function getBirthstone(month: number): string {
  return BIRTHSTONES[month - 1] ?? 'Unknown';
}

export function getBirthFlower(month: number): string {
  return BIRTH_FLOWERS[month - 1] ?? 'Unknown';
}

export function formatLifeStat(value: number): string {
  if (value >= 1_000_000_000) {
    return `${(value / 1_000_000_000).toFixed(1)} billion`;
  }
  if (value >= 1_000_000) {
    return `${(value / 1_000_000).toFixed(1)} million`;
  }
  return formatNumber(value);
}
