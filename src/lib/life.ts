import { addDays, addYears, compareDates, daysBetween, type CalendarDate } from './dates';

export const WEEKS_PER_YEAR = 52;
export const HOURS_PER_WEEK = 168;
export const SCHOOL_START_AGE = 6;
export const WORK_START_AGE = 22;

export type Phase = 'childhood' | 'school' | 'work' | 'later';

export interface LifeWeeks {
  total: number;
  /** Full weeks behind you. Also the index of the week you are in now. */
  lived: number;
  /** Weeks ahead, counting the one you are in. */
  left: number;
  age: number;
  percentLived: number;
  /** True once the chosen lifespan has passed. */
  beyond: boolean;
}

/** Age in completed years. Negative before birth. */
export function ageOn(birth: CalendarDate, date: CalendarDate): number {
  const age = date.y - birth.y;
  return compareDates(date, addYears(birth, age)) < 0 ? age - 1 : age;
}

/**
 * Position of a date on the grid. Each row runs from one birthday to the next
 * and has 52 cells; the last cell takes in the one or two spare days, so rows
 * never drift away from birthdays.
 */
export function weekIndexOf(birth: CalendarDate, date: CalendarDate): number {
  const age = ageOn(birth, date);
  const week = Math.floor(daysBetween(addYears(birth, age), date) / 7);
  return age * WEEKS_PER_YEAR + Math.min(week, WEEKS_PER_YEAR - 1);
}

/** First and last day covered by a grid cell. */
export function cellDates(birth: CalendarDate, index: number): { start: CalendarDate; end: CalendarDate } {
  const age = Math.floor(index / WEEKS_PER_YEAR);
  const week = index % WEEKS_PER_YEAR;
  const start = addDays(addYears(birth, age), week * 7);
  const end = week === WEEKS_PER_YEAR - 1 ? addDays(addYears(birth, age + 1), -1) : addDays(start, 6);
  return { start, end };
}

export function lifeWeeks(birth: CalendarDate, today: CalendarDate, lifespan: number): LifeWeeks {
  const total = lifespan * WEEKS_PER_YEAR;
  const index = Math.max(0, weekIndexOf(birth, today));
  const lived = Math.min(index, total);
  return {
    total,
    lived,
    left: total - lived,
    age: Math.max(0, ageOn(birth, today)),
    percentLived: (lived / total) * 100,
    beyond: index >= total,
  };
}

export function phaseAt(age: number, retireAge: number): Phase {
  if (age < SCHOOL_START_AGE) return 'childhood';
  if (age < WORK_START_AGE) return 'school';
  return age < retireAge ? 'work' : 'later';
}

export interface FreeTimeInput {
  lived: number;
  total: number;
  sleepPerDay: number;
  workPerWeek: number;
  commutePerWeek: number;
  choresPerDay: number;
  retireAge: number;
  /** Weeks actually worked in a year, after holidays. */
  workWeeksPerYear: number;
}

/** Every field is in whole-week equivalents (168 hours). The parts add up to `left`. */
export interface FreeTime {
  left: number;
  sleep: number;
  work: number;
  commute: number;
  chores: number;
  free: number;
}

export function freeTime(input: FreeTimeInput): FreeTime {
  const left = Math.max(0, input.total - input.lived);
  const careerStart = Math.max(input.lived, WORK_START_AGE * WEEKS_PER_YEAR);
  const careerEnd = Math.min(input.total, input.retireAge * WEEKS_PER_YEAR);
  const workedShare = Math.min(1, Math.max(0, input.workWeeksPerYear / WEEKS_PER_YEAR));
  const workingWeeks = Math.max(0, careerEnd - careerStart) * workedShare;

  const result: FreeTime = { left, sleep: 0, work: 0, commute: 0, chores: 0, free: 0 };
  const addWeeks = (count: number, working: boolean) => {
    // Each claim only gets the hours that are still unclaimed, so a week never exceeds 168.
    let open = HOURS_PER_WEEK;
    const claim = (hours: number) => {
      const taken = Math.min(open, Math.max(0, hours));
      open -= taken;
      return (taken * count) / HOURS_PER_WEEK;
    };
    result.sleep += claim(input.sleepPerDay * 7);
    if (working) {
      result.work += claim(input.workPerWeek);
      result.commute += claim(input.commutePerWeek);
    }
    result.chores += claim(input.choresPerDay * 7);
    result.free += (open * count) / HOURS_PER_WEEK;
  };
  addWeeks(workingWeeks, true);
  addWeeks(left - workingWeeks, false);
  return result;
}
