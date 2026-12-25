import { describe, expect, it } from 'vitest';
import { DEFAULT_STATE, encodeLife, encodePeople, readParams, type LifeState } from './share';

const today = { y: 2026, m: 12, d: 25 };
const read = (q: string) => readParams(new URLSearchParams(q), today);

describe('share links', () => {
  it('never contain the day of birth', () => {
    const q = encodeLife({ ...DEFAULT_STATE, birth: { y: 1995, m: 3, d: 14 } });
    expect(q.get('b')).toBe('1995-03');
    expect(q.toString()).not.toContain('14');
  });

  it('never contain typed milestone text', () => {
    const s: LifeState = {
      ...DEFAULT_STATE,
      milestones: [
        { label: 'Married Jane Doe', y: 2020, m: 6 },
        { label: 'Graduation', y: 2017, m: 5 },
      ],
    };
    const q = encodeLife(s).toString();
    expect(q).not.toMatch(/jane|doe|married/i);
    expect(read(q)?.milestones).toEqual([
      { label: 'Milestone', y: 2020, m: 6 },
      { label: 'Graduation', y: 2017, m: 5 },
    ]);
  });

  it('round-trip everything else', () => {
    const s: LifeState = {
      ...DEFAULT_STATE,
      birth: { y: 1988, m: 11, d: 2 },
      lifespan: 90,
      sleep: 7.5,
      work: 50,
      retire: 60,
      commute: 90,
      chores: 1.5,
      weeksOff: 6,
      hemisphere: 'south',
      show: ['school', 'milestones'],
    };
    expect({ ...DEFAULT_STATE, ...read(encodeLife(s).toString()) }).toEqual({ ...s, birth: { y: 1988, m: 11, d: 15 } });
  });

  it('keep the person out of a life link and the birth date out of a person link', () => {
    expect([...encodeLife(DEFAULT_STATE).keys()].some((k) => k.startsWith('p'))).toBe(false);
    const q = encodePeople({ who: 'dad', age: 70, lifespan: 90, visits: 4, meals: 3, known: 40, together: 19 });
    expect(q.has('b')).toBe(false);
    expect(read(q.toString())?.person).toEqual({ who: 'dad', age: 70, lifespan: 90, visits: 4, meals: 3, known: 40, together: 19 });
  });

  it('return null when there is nothing of ours in the query', () => {
    expect(read('')).toBeNull();
    expect(read('utm_source=reddit&fbclid=1')).toBeNull();
  });

  it('ignore broken, out-of-range and future values', () => {
    expect(read('b=2090-01')?.birth).toBeUndefined();
    expect(read('b=1995-13')?.birth).toBeUndefined();
    expect(read('b=<script>')).toEqual({});
    expect(read('to=999&s=-4&w=abc&r=1e9')).toEqual({});
    expect(read('s=')).toEqual({});
    expect(read('m=zzz.2020-01~grad.2020-99~grad.2020-01')?.milestones).toEqual([{ label: 'Graduation', y: 2020, m: 1 }]);
  });

  it('keep at most three milestones', () => {
    expect(read('m=x.2001-01~x.2002-01~x.2003-01~x.2004-01')?.milestones).toHaveLength(3);
  });

  it('do not place a birth in the current month after today', () => {
    expect(readParams(new URLSearchParams('b=2026-12'), { y: 2026, m: 12, d: 3 })?.birth).toEqual({ y: 2026, m: 12, d: 3 });
  });
});
