export interface TimeTogetherInput {
  theirAge: number;
  theirLifespan: number;
  visitsPerYear: number;
  mealsPerVisit: number;
  yearsKnown: number;
  /** Years under one roof, counted as every day of the year. */
  yearsTogether: number;
}

export interface TimeTogether {
  yearsLeft: number;
  visitsLeft: number;
  mealsLeft: number;
  /** Days already shared: every day under one roof, plus the visits since. */
  daysShared: number;
  /** Share of all your days together that is still ahead. */
  percentLeft: number;
  beyond: boolean;
}

const DAYS_PER_YEAR = 365;

export function timeTogether(input: TimeTogetherInput): TimeTogether {
  const visitsPerYear = Math.min(DAYS_PER_YEAR, Math.max(0, input.visitsPerYear));
  const yearsKnown = Math.max(0, Math.min(input.yearsKnown, input.theirAge));
  const yearsTogether = Math.max(0, Math.min(input.yearsTogether, yearsKnown));
  const yearsLeft = Math.max(0, input.theirLifespan - input.theirAge);

  const visitsLeft = Math.round(yearsLeft * visitsPerYear);
  const daysShared = Math.round(yearsTogether * DAYS_PER_YEAR + (yearsKnown - yearsTogether) * visitsPerYear);
  const all = daysShared + visitsLeft;
  return {
    yearsLeft,
    visitsLeft,
    mealsLeft: Math.round(visitsLeft * Math.max(0, input.mealsPerVisit)),
    daysShared,
    percentLeft: all === 0 ? 0 : (visitsLeft / all) * 100,
    beyond: input.theirAge >= input.theirLifespan,
  };
}
