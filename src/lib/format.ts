import type { CalendarDate } from './dates';

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const count = (n: number) => Math.round(n).toLocaleString('en-US');

export const plural = (n: number, one: string, many = `${one}s`) => `${count(n)} ${Math.round(n) === 1 ? one : many}`;

/** Keeps very small and very large shares honest instead of rounding them to 0% or 100%. */
export function percent(value: number): string {
  if (value > 0 && value < 1) return 'less than 1%';
  if (value > 99 && value < 100) return 'more than 99%';
  return `${Math.round(value)}%`;
}

export function shortDate({ y, m, d }: CalendarDate, withYear = true): string {
  const text = `${MONTHS[m - 1]!.slice(0, 3)} ${d}`;
  return withYear ? `${text}, ${y}` : text;
}
