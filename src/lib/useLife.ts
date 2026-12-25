import { useMemo } from 'react';
import { addYears } from './dates';
import { freeTime, lifeWeeks, weekIndexOf } from './life';
import { useStore } from './store';

/** Everything the pages derive from the visitor's entries. */
export function useLife() {
  const { life, today } = useStore();
  return useMemo(() => {
    const weeks = lifeWeeks(life.birth, today, life.lifespan);
    const base = {
      lived: weeks.lived,
      total: weeks.total,
      sleepPerDay: life.sleep,
      workPerWeek: life.work,
      retireAge: life.retire,
      workWeeksPerYear: 52 - life.weeksOff,
    };
    return {
      weeks,
      end: addYears(life.birth, life.lifespan),
      marks: life.milestones.map(({ label, y, m }) => {
        // Milestones only carry a month. One in the birth month belongs to the first week.
        const sameMonth = y === life.birth.y && m === life.birth.m;
        return { label: label.trim() || 'Milestone', index: sameMonth ? 0 : weekIndexOf(life.birth, { y, m, d: 1 }) };
      }),
      afterSleepAndWork: freeTime({ ...base, commutePerWeek: 0, choresPerDay: 0 }),
      afterEverything: freeTime({ ...base, commutePerWeek: (life.commute * 5) / 60, choresPerDay: life.chores }),
    };
  }, [life, today]);
}
