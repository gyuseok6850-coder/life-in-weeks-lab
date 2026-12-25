import { HOURS_PER_WEEK, WEEKS_PER_YEAR } from './life';
import { timeTogether } from './people';
import { POSTER_WIDTH } from './poster';

const WEEKENDS_PER_YEAR = 365.2425 / 7;

/** Weekends between two birthdays. A year holds slightly more than 52. */
export function weekendsBetweenAges(from: number, to: number): number {
  return Math.round(Math.max(0, to - from) * WEEKENDS_PER_YEAR);
}

/** Weekends left once some are lost. Each share is a fraction from 0 to 1, and the two are allowed to overlap. */
export function openWeekends(total: number, rainy: number, busy: number): number {
  const keep = (share: number) => 1 - Math.min(1, Math.max(0, share));
  return Math.round(total * keep(rainy) * keep(busy));
}

export interface AgePlan {
  retireAge: number;
  healthyUntil: number;
  lifespan: number;
}

/** What is ahead on a given birthday, in the units the guides compare. */
export function outlookAt(age: number, { retireAge, healthyUntil, lifespan }: AgePlan) {
  const yearsTo = (target: number) => Math.max(0, target - age);
  const workingYears = Math.min(yearsTo(retireAge), yearsTo(lifespan));
  return {
    weeksLived: age * WEEKS_PER_YEAR,
    weeksLeft: yearsTo(lifespan) * WEEKS_PER_YEAR,
    weekendsLeft: weekendsBetweenAges(age, lifespan),
    summersLeft: yearsTo(lifespan),
    healthyDecades: Math.min(yearsTo(healthyUntil), yearsTo(lifespan)) / 10,
    weeksToRetirement: workingYears * WEEKS_PER_YEAR,
    weeksRetired: (yearsTo(lifespan) - workingYears) * WEEKS_PER_YEAR,
  };
}

/** Hours in one ordinary week. */
export interface WeekPattern {
  sleep: number;
  work: number;
  commute: number;
  care: number;
  chores: number;
  screens: number;
}

/** The three working weeks compared in the free time guide. */
export const JOB_WEEKS = {
  office: { sleep: 56, work: 42.5, commute: 4.5, care: 12, chores: 14, screens: 18 },
  shifts: { sleep: 62, work: 37.5, commute: 2.5, care: 12, chores: 14, screens: 18 },
  remote: { sleep: 56, work: 44.5, commute: 0, care: 11, chores: 14, screens: 18 },
} as const satisfies Record<string, WeekPattern>;

/** `open` is what the fixed commitments leave. `chosen` is what is still there after screens. */
export function weekHours({ sleep, work, commute, care, chores, screens }: WeekPattern) {
  const open = Math.max(0, HOURS_PER_WEEK - sleep - work - commute - care - chores);
  return { open, chosen: Math.max(0, open - screens) };
}

export interface ParentExample {
  parentAge: number;
  childAge: number;
  planUntil: number;
  visitsPerYear: number;
  daysPerVisit: number;
  hoursPerDay: number;
}

const YEARS_AT_HOME = 18;

export function tailEnd(e: ParentExample) {
  const daysPerYear = e.visitsPerYear * e.daysPerVisit;
  const { yearsLeft, visitsLeft: daysLeft, percentLeft } = timeTogether({
    theirAge: e.parentAge,
    theirLifespan: e.planUntil,
    visitsPerYear: daysPerYear,
    mealsPerVisit: 0,
    yearsKnown: e.childAge,
    yearsTogether: YEARS_AT_HOME,
  });
  return { daysPerYear, daysLeft, percentLeft, visitsLeft: yearsLeft * e.visitsPerYear, hoursLeft: daysLeft * e.hoursPerDay };
}

/** Pixels per inch when the poster is printed at this width. */
export function posterDpi(widthInches: number): number {
  return Math.round(POSTER_WIDTH / widthInches);
}
