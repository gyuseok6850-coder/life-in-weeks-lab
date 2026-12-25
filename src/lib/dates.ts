/** Calendar dates without times or time zones. Months run from 1 to 12. */
export interface CalendarDate {
  y: number;
  m: number;
  d: number;
}

export type Season = 'spring' | 'summer' | 'autumn' | 'winter';
export type Hemisphere = 'north' | 'south';

const DAY_MS = 86_400_000;

export function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export function daysInMonth(year: number, month: number): number {
  if (month === 2) return isLeapYear(year) ? 29 : 28;
  return [4, 6, 9, 11].includes(month) ? 30 : 31;
}

export function isValidDate({ y, m, d }: CalendarDate): boolean {
  return (
    Number.isInteger(y) &&
    Number.isInteger(m) &&
    Number.isInteger(d) &&
    m >= 1 &&
    m <= 12 &&
    d >= 1 &&
    d <= daysInMonth(y, m)
  );
}

/** Whole days since 1970-01-01. UTC has no daylight saving, so every day is the same length. */
function toDayNumber({ y, m, d }: CalendarDate): number {
  return Date.UTC(y, m - 1, d) / DAY_MS;
}

function fromDayNumber(n: number): CalendarDate {
  const date = new Date(n * DAY_MS);
  return { y: date.getUTCFullYear(), m: date.getUTCMonth() + 1, d: date.getUTCDate() };
}

/** Today in the visitor's own time zone. */
export function localToday(now = new Date()): CalendarDate {
  return { y: now.getFullYear(), m: now.getMonth() + 1, d: now.getDate() };
}

export function daysBetween(from: CalendarDate, to: CalendarDate): number {
  return toDayNumber(to) - toDayNumber(from);
}

export function compareDates(a: CalendarDate, b: CalendarDate): number {
  return daysBetween(b, a);
}

export function addDays(date: CalendarDate, days: number): CalendarDate {
  return fromDayNumber(toDayNumber(date) + days);
}

/** The same day in another year. 29 February becomes 28 February in common years. */
export function addYears(date: CalendarDate, years: number): CalendarDate {
  const y = date.y + years;
  return { y, m: date.m, d: Math.min(date.d, daysInMonth(y, date.m)) };
}

/** Weekends with at least one day in [from, to). Every such weekend has its Sunday in the range. */
export function countWeekends(from: CalendarDate, to: CalendarDate): number {
  const a = toDayNumber(from);
  const b = toDayNumber(to);
  if (b <= a) return 0;
  // Day 0 was a Thursday, so Sundays are the days where (n + 4) is a multiple of 7.
  const sundaysBefore = (n: number) => Math.floor((n + 3) / 7);
  return sundaysBefore(b) - sundaysBefore(a);
}

const NORTHERN_START: Record<Season, number> = { spring: 3, summer: 6, autumn: 9, winter: 12 };

/** Meteorological seasons (three whole months) with at least one day in [from, to). */
export function countSeasons(from: CalendarDate, to: CalendarDate, season: Season, hemisphere: Hemisphere): number {
  if (compareDates(to, from) <= 0) return 0;
  const northern = NORTHERN_START[season];
  const startMonth = hemisphere === 'north' ? northern : ((northern + 5) % 12) + 1;
  const endMonth = ((startMonth + 2) % 12) + 1;
  let count = 0;
  for (let y = from.y - 1; y <= to.y; y++) {
    const start = { y, m: startMonth, d: 1 };
    const end = { y: endMonth < startMonth ? y + 1 : y, m: endMonth, d: 1 };
    if (compareDates(end, from) > 0 && compareDates(start, to) < 0) count++;
  }
  return count;
}

/** Christmas Days in [from, to), today included. */
export function countChristmases(from: CalendarDate, to: CalendarDate): number {
  let count = 0;
  for (let y = from.y; y <= to.y; y++) {
    const christmas = { y, m: 12, d: 25 };
    if (compareDates(christmas, from) >= 0 && compareDates(christmas, to) < 0) count++;
  }
  return count;
}
