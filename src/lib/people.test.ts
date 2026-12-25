import { describe, expect, it } from 'vitest';
import { timeTogether } from './people';

const mom = { theirAge: 62, theirLifespan: 85, visitsPerYear: 10, mealsPerVisit: 2, yearsKnown: 31, yearsTogether: 18 };

describe('timeTogether', () => {
  it('counts the visits and meals that remain', () => {
    const r = timeTogether(mom);
    expect(r.yearsLeft).toBe(23);
    expect(r.visitsLeft).toBe(230);
    expect(r.mealsLeft).toBe(460);
  });

  it('compares them with the days already shared', () => {
    const r = timeTogether(mom);
    expect(r.daysShared).toBe(18 * 365 + 13 * 10);
    expect(r.percentLeft).toBeCloseTo((230 / (6700 + 230)) * 100, 6);
  });

  it('works for someone you never lived with', () => {
    const r = timeTogether({ ...mom, theirAge: 30, theirLifespan: 80, visitsPerYear: 12, yearsKnown: 10, yearsTogether: 0 });
    expect(r.daysShared).toBe(120);
    expect(r.visitsLeft).toBe(600);
    expect(r.percentLeft).toBeCloseTo((600 / 720) * 100, 6);
  });

  it('has nothing left once they are past the age you set', () => {
    const r = timeTogether({ ...mom, theirAge: 90 });
    expect(r).toMatchObject({ yearsLeft: 0, visitsLeft: 0, mealsLeft: 0, percentLeft: 0, beyond: true });
  });

  it('never counts more years than the two of you have had', () => {
    const r = timeTogether({ ...mom, theirAge: 20, yearsKnown: 31, yearsTogether: 40 });
    expect(r.daysShared).toBe(20 * 365);
  });

  it('handles zero visits without dividing by zero', () => {
    const r = timeTogether({ ...mom, visitsPerYear: 0, yearsKnown: 0, yearsTogether: 0 });
    expect(r.visitsLeft).toBe(0);
    expect(r.percentLeft).toBe(0);
  });

  it('counts at most one visit a day', () => {
    expect(timeTogether({ ...mom, visitsPerYear: 1000 }).visitsLeft).toBe(23 * 365);
  });
});
