export const FAMOUS_BIRTHDAYS: Record<string, string[]> = {
  '1-17': ['Muhammad Ali', 'Michelle Obama'],
  '2-11': ['Thomas Edison', 'Jennifer Aniston'],
  '3-14': ['Albert Einstein', 'Stephen Curry'],
  '4-15': ['Leonardo da Vinci', 'Emma Watson'],
  '5-9': ['Billy Joel', 'Rosario Dawson'],
  '6-15': ['Helen Hunt', 'Ice Cube'],
  '7-26': ['Sandra Bullock', 'Mick Jagger'],
  '8-15': ['Napoleon Bonaparte', 'Jennifer Lawrence'],
  '9-5': ['Freddie Mercury', 'Michael Keaton'],
  '10-2': ['Mahatma Gandhi', 'Sting'],
  '11-14': ['Jawaharlal Nehru', 'Prince Charles'],
  '12-25': ['Isaac Newton', 'Justin Trudeau'],
};

export function getFamousBirthdays(month: number, day: number): string[] {
  return FAMOUS_BIRTHDAYS[`${month}-${day}`] ?? [];
}
