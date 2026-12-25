export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Date of the last content change, used as the sitemap's lastmod. Missing on pages that are not indexed. */
  updated?: string;
}

/** Every indexable page. Drives the prerender step, the sitemap and the navigation. */
export const ROUTES = [
  {
    path: '/',
    title: 'Your Life in Weeks: See All 4,000 on One Page | WeekMark',
    description:
      'Enter your birthday and see your whole life as a grid of weeks: lived, left, weekends, summers and free time. Free, private, and runs in your browser.',
    updated: '2026-12-25',
  },
  {
    path: '/time-with-parents',
    title: 'Time Left With Your Parents Calculator | WeekMark',
    description:
      'How many more visits and meals will you share with your parents? Enter their age and how often you meet to see the days left, and the share already behind you.',
    updated: '2026-12-25',
  },
  {
    path: '/remaining-summers',
    title: 'How Many Summers Do I Have Left? | WeekMark',
    description:
      'Count the summers, weekends, winters and Christmases you have left, based on your birthday and a lifespan you choose. Works for both hemispheres.',
    updated: '2026-12-25',
  },
  {
    path: '/sleep-work-breakdown',
    title: 'How Much Free Time Is Left After Sleep and Work? | WeekMark',
    description:
      'Take sleep, work, commuting and chores out of the weeks you have left and see how much of your life is really free time.',
    updated: '2026-12-25',
  },
  {
    path: '/guides/how-to-read-your-life-in-weeks',
    title: 'How to Read Your Life in Weeks | WeekMark',
    description:
      'What a life in weeks grid can tell you, what it can’t, and five ways to use one without scaring yourself. A short, practical guide.',
    updated: '2026-12-25',
  },
  {
    path: '/about',
    title: 'About WeekMark',
    description: 'What WeekMark is, how it counts your weeks, and how to get in touch.',
    updated: '2026-12-25',
  },
  {
    path: '/privacy',
    title: 'Privacy | WeekMark',
    description:
      'WeekMark does its math on your device. Read what stays in your browser, what a share link contains, and how analytics and advertising work here.',
    updated: '2026-12-25',
  },
  {
    path: '/terms',
    title: 'Terms of Use | WeekMark',
    description:
      'The terms for using WeekMark: a free tool that gives estimates for planning, not professional advice, plus notes on ownership and liability.',
    updated: '2026-12-25',
  },
  {
    path: '/contact',
    title: 'Contact WeekMark',
    description:
      'Email WeekMark about a bug, a calculation that looks wrong, a feature idea or a privacy question, and see what to include in your message.',
    updated: '2026-12-25',
  },
] as const satisfies readonly RouteMeta[];

export const NOT_FOUND: RouteMeta = {
  path: '/404',
  title: 'Page not found | WeekMark',
  description: 'This page does not exist.',
};

export function normalizePath(pathname: string): string {
  return pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
}
