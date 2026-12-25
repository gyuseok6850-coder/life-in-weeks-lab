import { describe, expect, it } from 'vitest';
import {
  addDays,
  addYears,
  compareDates,
  countChristmases,
  countSeasons,
  countWeekends,
  daysBetween,
  daysInMonth,
  isLeapYear,
  isValidDate,
} from './dates';

const d = (y: number, m: number, day: number) => ({ y, m, d: day });

describe('leap years', () => {
  it('follows the 4 / 100 / 400 rule', () => {
    expect(isLeapYear(2024)).toBe(true);
    expect(isLeapYear(2023)).toBe(false);
    expect(isLeapYear(1900)).toBe(false);
    expect(isLeapYear(2100)).toBe(false);
    expect(isLeapYear(2000)).toBe(true);
  });

  it('gives February the right length', () => {
    expect(daysInMonth(2024, 2)).toBe(29);
    expect(daysInMonth(2025, 2)).toBe(28);
    expect(daysInMonth(2025, 4)).toBe(30);
    expect(daysInMonth(2025, 12)).toBe(31);
  });

  it('rejects dates that do not exist', () => {
    expect(isValidDate(d(2024, 2, 29))).toBe(true);
    expect(isValidDate(d(2023, 2, 29))).toBe(false);
    expect(isValidDate(d(2023, 13, 1))).toBe(false);
    expect(isValidDate(d(2023, 0, 1))).toBe(false);
    expect(isValidDate(d(2023, 4, 31))).toBe(false);
    expect(isValidDate(d(2023.5, 4, 1))).toBe(false);
  });
});

describe('date arithmetic', () => {
  it('counts days across leap and common years', () => {
    expect(daysBetween(d(2024, 1, 1), d(2025, 1, 1))).toBe(366);
    expect(daysBetween(d(2025, 1, 1), d(2026, 1, 1))).toBe(365);
    expect(daysBetween(d(2000, 1, 1), d(1999, 12, 31))).toBe(-1);
  });

  it('is not thrown off by daylight saving changes', () => {
    expect(daysBetween(d(2026, 3, 7), d(2026, 3, 9))).toBe(2);
    expect(addDays(d(2026, 3, 7), 2)).toEqual(d(2026, 3, 9));
  });

  it('moves a 29 February birthday to 28 February in common years', () => {
    expect(addYears(d(2004, 2, 29), 1)).toEqual(d(2005, 2, 28));
    expect(addYears(d(2004, 2, 29), 4)).toEqual(d(2008, 2, 29));
  });

  it('orders dates', () => {
    expect(compareDates(d(2020, 1, 2), d(2020, 1, 1))).toBeGreaterThan(0);
    expect(compareDates(d(2020, 1, 1), d(2020, 1, 1))).toBe(0);
  });
});

describe('countWeekends', () => {
  // 2026-12-25 is a Friday.
  it('counts whole weekends in the range', () => {
    expect(countWeekends(d(2026, 12, 25), d(2027, 1, 8))).toBe(2);
  });
  it('still counts a weekend that is under way', () => {
    expect(countWeekends(d(2026, 12, 26), d(2026, 12, 28))).toBe(1);
    expect(countWeekends(d(2026, 12, 27), d(2026, 12, 28))).toBe(1);
    expect(countWeekends(d(2026, 12, 28), d(2027, 1, 2))).toBe(0);
  });
  it('is zero for an empty or reversed range', () => {
    expect(countWeekends(d(2026, 12, 25), d(2026, 12, 25))).toBe(0);
    expect(countWeekends(d(2026, 12, 25), d(2020, 1, 1))).toBe(0);
  });
  it('matches a day-by-day count over several years', () => {
    const from = d(2023, 5, 17);
    const to = d(2029, 2, 3);
    let sundays = 0;
    for (let i = 0; i < daysBetween(from, to); i++) {
      const x = addDays(from, i);
      if (new Date(Date.UTC(x.y, x.m - 1, x.d)).getUTCDay() === 0) sundays++;
    }
    expect(countWeekends(from, to)).toBe(sundays);
  });
});

describe('countSeasons', () => {
  it('counts northern summers from June to August', () => {
    expect(countSeasons(d(2026, 12, 25), d(2030, 1, 1), 'summer', 'north')).toBe(3);
  });
  it('includes the summer you are in, up to its last day', () => {
    expect(countSeasons(d(2026, 8, 31), d(2027, 1, 1), 'summer', 'north')).toBe(1);
    expect(countSeasons(d(2026, 9, 1), d(2027, 1, 1), 'summer', 'north')).toBe(0);
  });
  it('shifts by six months in the southern hemisphere', () => {
    expect(countSeasons(d(2026, 12, 25), d(2027, 6, 1), 'summer', 'south')).toBe(1);
    expect(countSeasons(d(2027, 3, 1), d(2027, 11, 30), 'summer', 'south')).toBe(0);
  });
  it('counts a winter that spans two calendar years once', () => {
    expect(countSeasons(d(2027, 1, 10), d(2027, 6, 1), 'winter', 'north')).toBe(1);
    expect(countSeasons(d(2026, 12, 25), d(2028, 2, 1), 'winter', 'north')).toBe(2);
  });
  it('is zero for an empty range', () => {
    expect(countSeasons(d(2026, 7, 1), d(2026, 7, 1), 'summer', 'north')).toBe(0);
  });
});

describe('countChristmases', () => {
  it('includes today when today is Christmas', () => {
    expect(countChristmases(d(2026, 12, 25), d(2027, 12, 25))).toBe(1);
    expect(countChristmases(d(2026, 12, 26), d(2027, 12, 26))).toBe(1);
    expect(countChristmases(d(2026, 12, 26), d(2027, 12, 25))).toBe(0);
  });
});
