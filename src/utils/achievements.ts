import type { Achievement, AgeResult } from '../types';

export function getAchievements(result: AgeResult): Achievement[] {
  const { breakdown, dob } = result;

  return [
    {
      id: 'leap-baby',
      icon: '🌙',
      title: 'Leap Year Explorer',
      description: 'Born near a leap year cycle',
      unlocked: breakdown.leapYearsLived > 0,
    },
    {
      id: '10k-days',
      icon: '🏅',
      title: '10,000 Days Club',
      description: 'Lived 10,000+ days',
      unlocked: breakdown.totalDays >= 10000,
    },
    {
      id: 'million-minutes',
      icon: '⏱️',
      title: 'Million Minute Milestone',
      description: 'Over 1 million minutes of life',
      unlocked: breakdown.totalMinutes >= 1_000_000,
    },
    {
      id: 'weekend-warrior',
      icon: '🎉',
      title: 'Weekend Warrior',
      description: '500+ weekends experienced',
      unlocked: Math.floor(breakdown.totalDays / 7 / 2) >= 500,
    },
    {
      id: 'millennial',
      icon: '📱',
      title: 'Digital Native Era',
      description: 'Born in 1981 or later',
      unlocked: dob.year >= 1981,
    },
    {
      id: 'century',
      icon: '💯',
      title: 'Century Kid',
      description: 'Born in the 2000s',
      unlocked: dob.year >= 2000,
    },
  ];
}
