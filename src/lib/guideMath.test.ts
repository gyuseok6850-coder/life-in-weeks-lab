import { describe, expect, it } from 'vitest';
import { countWeekends } from './dates';
import { JOB_WEEKS, openWeekends, outlookAt, posterDpi, tailEnd, weekendsBetweenAges, weekHours } from './guideMath';

describe('weekendsBetweenAges', () => {
  it('stays within one weekend of a real calendar count', () => {
    for (const [from, to] of [[31, 75], [0, 80], [40, 41], [18, 60]] as const) {
      const calendar = countWeekends({ y: 1995 + from, m: 3, d: 14 }, { y: 1995 + to, m: 3, d: 14 });
      expect(Math.abs(weekendsBetweenAges(from, to) - calendar)).toBeLessThanOrEqual(1);
    }
  });
  it('gives the figures quoted in the guides', () => {
    expect(weekendsBetweenAges(31, 75)).toBe(2296);
    expect(weekendsBetweenAges(30, 40)).toBe(522);
    expect(weekendsBetweenAges(30, 80)).toBe(2609);
  });
  it('is zero when the target age has passed', () => {
    expect(weekendsBetweenAges(75, 75)).toBe(0);
    expect(weekendsBetweenAges(80, 75)).toBe(0);
  });
});

describe('openWeekends', () => {
  it('lets rainy and busy weekends overlap', () => {
    expect(openWeekends(1200, 1 / 4, 0)).toBe(900);
    expect(openWeekends(1200, 0, 1 / 3)).toBe(800);
    expect(openWeekends(1200, 1 / 4, 1 / 3)).toBe(600);
  });
  it('never leaves the range from zero to the total', () => {
    expect(openWeekends(1200, 0, 0)).toBe(1200);
    expect(openWeekends(1200, 2, 0.5)).toBe(0);
    expect(openWeekends(1200, -1, 0)).toBe(1200);
  });
});

describe('outlookAt', () => {
  const plan = { retireAge: 65, healthyUntil: 70, lifespan: 80 };
  it('works out a 30th birthday', () => {
    expect(outlookAt(30, plan)).toEqual({
      weeksLived: 1560,
      weeksLeft: 2600,
      weekendsLeft: 2609,
      summersLeft: 50,
      healthyDecades: 4,
      weeksToRetirement: 1820,
      weeksRetired: 780,
    });
  });
  it('splits the weeks left between work and retirement at every age', () => {
    for (const age of [25, 30, 35, 40, 66, 80, 90]) {
      const o = outlookAt(age, plan);
      expect(o.weeksToRetirement + o.weeksRetired).toBe(o.weeksLeft);
    }
  });
  it('does not count healthy years beyond the lifespan', () => {
    expect(outlookAt(30, { ...plan, healthyUntil: 95 }).healthyDecades).toBe(5);
  });
});

describe('weekHours', () => {
  const week = { sleep: 56, work: 42.5, commute: 4.5, care: 12, chores: 14, screens: 18 };
  it('gives the figures quoted for each kind of job', () => {
    expect(weekHours(JOB_WEEKS.office)).toEqual({ open: 39, chosen: 21 });
    expect(weekHours(JOB_WEEKS.shifts)).toEqual({ open: 40, chosen: 22 });
    expect(weekHours(JOB_WEEKS.remote)).toEqual({ open: 42.5, chosen: 24.5 });
  });
  it('subtracts from 168 hours', () => {
    expect(weekHours(week)).toEqual({ open: 39, chosen: 21 });
  });
  it('stops at zero in an overbooked week', () => {
    expect(weekHours({ ...week, work: 120 })).toEqual({ open: 0, chosen: 0 });
    expect(weekHours({ ...week, screens: 60 })).toEqual({ open: 39, chosen: 0 });
  });
});

describe('tailEnd', () => {
  const family = { parentAge: 65, childAge: 35, planUntil: 85 };
  it('matches the worked examples', () => {
    const near = tailEnd({ ...family, visitsPerYear: 52, daysPerVisit: 1, hoursPerDay: 3 });
    expect(near).toMatchObject({ daysPerYear: 52, daysLeft: 1040, visitsLeft: 1040, hoursLeft: 3120 });
    expect(near.percentLeft).toBeCloseTo((1040 / (18 * 365 + 17 * 52 + 1040)) * 100, 6);
    const abroad = tailEnd({ ...family, visitsPerYear: 1, daysPerVisit: 14, hoursPerDay: 10 });
    expect(abroad).toMatchObject({ daysPerYear: 14, daysLeft: 280, visitsLeft: 20, hoursLeft: 2800 });
  });
  it('is zero once the planning age has passed', () => {
    expect(tailEnd({ ...family, parentAge: 90, visitsPerYear: 12, daysPerVisit: 1, hoursPerDay: 5 })).toMatchObject({
      daysLeft: 0,
      visitsLeft: 0,
      hoursLeft: 0,
    });
  });
});

describe('posterDpi', () => {
  it('spreads 1,080 pixels over the printed width', () => {
    expect(posterDpi(3.6)).toBe(300);
    expect(posterDpi(4)).toBe(270);
    expect(posterDpi(8)).toBe(135);
    expect(posterDpi(16)).toBe(68);
  });
});
