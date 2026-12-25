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
    path: '/guides/life-in-weeks-at-30',
    title: 'Turning 30 in Weeks: What’s Left at 25, 30, 35 and 40 | WeekMark',
    description:
      'At 30 you’ve lived 1,560 weeks. Compare the weeks, weekends, summers and healthy decades ahead at 25, 30, 35 and 40, with questions to think over.',
    updated: '2026-12-25',
  },
  {
    path: '/guides/how-many-weekends-are-left',
    title: 'How Many Weekends Do You Have Left? A Counter | WeekMark',
    description:
      'Count the weekends between your age now and the age you hope to stay active until, then take out the rainy and busy ones. With a summary to share.',
    updated: '2026-12-25',
  },
  {
    path: '/guides/calculating-free-time-after-work',
    title: 'How to Calculate Your Real Free Time After Work | WeekMark',
    description:
      'Subtract sleep, work, commuting, chores and screens from 168 hours. A worked comparison of a 9-to-5, shift work and remote work.',
    updated: '2026-12-25',
  },
  {
    path: '/guides/time-with-aging-parents-math',
    title: 'Time With Aging Parents: The Tail End Math | WeekMark',
    description:
      'Days a year times years left: how the “tail end” idea works, with examples for families living nearby, in another city and in another country.',
    updated: '2026-12-25',
  },
  {
    path: '/guides/memento-mori-grid-explained',
    title: 'Memento Mori Grids Explained, and How to Print One | WeekMark',
    description:
      'Where the 4,000-week life grid comes from, from Seneca to modern life calendars, how to keep one without anxiety, and how to print the poster.',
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
