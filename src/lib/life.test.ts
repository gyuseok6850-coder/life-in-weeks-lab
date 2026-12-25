import { describe, expect, it } from 'vitest';
import { cellDates, freeTime, lifeWeeks, phaseAt, weekIndexOf } from './life';

const d = (y: number, m: number, day: number) => ({ y, m, d: day });
const birth = d(1995, 3, 14);

describe('lifeWeeks', () => {
  it('uses 52 weeks for each year of life', () => {
    const today = d(2026, 12, 25);
    expect(lifeWeeks(birth, today, 80).total).toBe(4160);
    expect(lifeWeeks(birth, today, 85).total).toBe(4420);
    expect(lifeWeeks(birth, today, 90).total).toBe(4680);
  });

  it('places the default example in the right week', () => {
    // 31 full years, then 286 days after the 2026 birthday: 40 full weeks.
    expect(lifeWeeks(birth, d(2026, 12, 25), 80)).toEqual({
      total: 4160,
      lived: 31 * 52 + 40,
      left: 4160 - (31 * 52 + 40),
      age: 31,
      percentLived: ((31 * 52 + 40) / 4160) * 100,
      beyond: false,
    });
  });

  it('starts at zero on the day of birth and moves on after seven days', () => {
    expect(lifeWeeks(birth, birth, 80).lived).toBe(0);
    expect(lifeWeeks(birth, d(1995, 3, 20), 80).lived).toBe(0);
    expect(lifeWeeks(birth, d(1995, 3, 21), 80).lived).toBe(1);
  });

  it('starts a new row exactly on each birthday', () => {
    for (let age = 1; age <= 80; age++) {
      expect(weekIndexOf(birth, d(1995 + age, 3, 14))).toBe(age * 52);
      expect(weekIndexOf(birth, d(1995 + age, 3, 13))).toBe(age * 52 - 1);
    }
  });

  it('handles a 29 February birthday', () => {
    const leap = d(2004, 2, 29);
    expect(weekIndexOf(leap, d(2005, 2, 27))).toBe(51);
    expect(weekIndexOf(leap, d(2005, 2, 28))).toBe(52);
    expect(weekIndexOf(leap, d(2008, 2, 28))).toBe(4 * 52 - 1);
    expect(weekIndexOf(leap, d(2008, 2, 29))).toBe(4 * 52);
  });

  it('caps at the chosen lifespan', () => {
    const old = lifeWeeks(d(1930, 1, 1), d(2026, 12, 25), 80);
    expect(old).toMatchObject({ lived: 4160, left: 0, age: 96, percentLived: 100, beyond: true });
  });

  it('treats a future birth date as nothing lived yet', () => {
    expect(lifeWeeks(d(2027, 1, 1), d(2026, 12, 25), 80)).toMatchObject({ lived: 0, left: 4160, age: 0 });
  });
});

describe('cellDates', () => {
  it('round-trips with weekIndexOf for every cell', () => {
    for (const b of [birth, d(2004, 2, 29), d(1999, 12, 31)]) {
      for (let i = 0; i < 4160; i++) {
        const { start, end } = cellDates(b, i);
        if (weekIndexOf(b, start) !== i || weekIndexOf(b, end) !== i) {
          throw new Error(`cell ${i} does not round-trip`);
        }
      }
    }
  });
  it('lets the last week of a year absorb the spare days', () => {
    expect(cellDates(birth, 51)).toEqual({ start: d(1996, 3, 5), end: d(1996, 3, 13) });
  });
});

describe('phaseAt', () => {
  it('splits life at 6, 22 and the retirement age', () => {
    expect(phaseAt(0, 65)).toBe('childhood');
    expect(phaseAt(5, 65)).toBe('childhood');
    expect(phaseAt(6, 65)).toBe('school');
    expect(phaseAt(22, 65)).toBe('work');
    expect(phaseAt(64, 65)).toBe('work');
    expect(phaseAt(65, 65)).toBe('later');
  });
});

describe('freeTime', () => {
  const base = {
    lived: 30 * 52,
    total: 80 * 52,
    sleepPerDay: 8,
    workPerWeek: 40,
    commutePerWeek: 0,
    choresPerDay: 0,
    retireAge: 65,
    workWeeksPerYear: 52,
  };

  it('takes sleep from every week and work only until retirement', () => {
    const r = freeTime(base);
    expect(r.left).toBe(2600);
    expect(r.sleep).toBeCloseTo(2600 / 3, 6);
    expect(r.work).toBeCloseTo((35 * 52 * 40) / 168, 6);
    expect(r.free).toBeCloseTo(2600 - 2600 / 3 - (35 * 52 * 40) / 168, 6);
  });

  it('always adds back up to the weeks left', () => {
    for (const lived of [0, 500, 1652, 3400, 4159, 4160]) {
      const r = freeTime({ ...base, lived, commutePerWeek: 5, choresPerDay: 2, workWeeksPerYear: 48 });
      expect(r.sleep + r.work + r.commute + r.chores + r.free).toBeCloseTo(4160 - lived, 6);
    }
  });

  it('charges no work after retirement', () => {
    const r = freeTime({ ...base, lived: 70 * 52 });
    expect(r.work).toBe(0);
    expect(r.free).toBeCloseTo((520 * 2) / 3, 6);
  });

  it('charges no work before the working years begin', () => {
    const child = freeTime({ ...base, lived: 0 });
    expect(child.work).toBeCloseTo((43 * 52 * 40) / 168, 6);
  });

  it('allows for weeks off', () => {
    const r = freeTime({ ...base, workWeeksPerYear: 26, commutePerWeek: 10 });
    expect(r.work).toBeCloseTo((35 * 26 * 40) / 168, 6);
    expect(r.commute).toBeCloseTo((35 * 26 * 10) / 168, 6);
  });

  it('never goes below zero when the week is overbooked', () => {
    const r = freeTime({ ...base, sleepPerDay: 12, workPerWeek: 80, commutePerWeek: 20, choresPerDay: 6, retireAge: 80 });
    expect(r.free).toBeCloseTo(0, 6);
    expect(r.sleep + r.work + r.commute + r.chores).toBeCloseTo(2600, 6);
  });

  it('returns zeros when no weeks are left', () => {
    expect(freeTime({ ...base, lived: 4160 })).toEqual({ left: 0, sleep: 0, work: 0, commute: 0, chores: 0, free: 0 });
  });
});
