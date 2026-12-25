/** Every guide, in the order the lists show them. Each path also needs an entry in routes.ts. */
export const GUIDES = [
  {
    path: '/guides/how-to-read-your-life-in-weeks',
    title: 'How to read your life in weeks',
    blurb: 'What the grid can tell you, what it can’t, and five ways to use it.',
  },
  {
    path: '/guides/life-in-weeks-at-30',
    title: 'Your life in weeks at 30',
    blurb: 'The view from a 30th birthday, compared with 25, 35 and 40.',
  },
  {
    path: '/guides/how-many-weekends-are-left',
    title: 'How many weekends are left?',
    blurb: 'A quick counter that takes out the rainy and the busy ones.',
  },
  {
    path: '/guides/calculating-free-time-after-work',
    title: 'Calculating your free time after work',
    blurb: 'Where 168 hours go in an office job, in shift work and at home.',
  },
  {
    path: '/guides/time-with-aging-parents-math',
    title: 'The math of time with aging parents',
    blurb: 'The “tail end” idea, worked through for families near and far.',
  },
  {
    path: '/guides/memento-mori-grid-explained',
    title: 'The memento mori grid, explained',
    blurb: 'Where it comes from, how to live with one, and how to print yours.',
  },
] as const;

export type GuidePath = (typeof GUIDES)[number]['path'];

export interface Faq {
  question: string;
  answer: string;
}

/** Shown on the page and repeated as FAQPage data, so the two always match. Plain text only. */
export const FAQS: Partial<Record<GuidePath, readonly Faq[]>> = {
  '/guides/how-many-weekends-are-left': [
    {
      question: 'Why isn’t the answer just 52 times the years?',
      answer:
        'A year is 52 weeks plus one or two spare days. Those days add up to an extra weekend every five or six years, so ten years hold about 522 weekends rather than 520.',
    },
    {
      question: 'I work on Saturdays and Sundays. Does this still apply?',
      answer:
        'Yes, if you count pairs of days off instead. If you get two days off in a row most weeks, use the counter as it is. If your days off are split, or you only get a full pair every other week, set the busy share to 1 in 2.',
    },
    {
      question: 'Do long weekends change the count?',
      answer:
        'Not here, but they do add up. Six extra days off a year, each attached to a weekend, come to 240 days over 40 years. That’s the same as 120 more two-day weekends.',
    },
  ],
  '/guides/time-with-aging-parents-math': [
    {
      question: 'Does this predict how long my parents will live?',
      answer:
        'No. You choose the age to plan for, and the math multiplies from there. It knows nothing about health or family history. If you want an average for your country, its statistics office publishes life tables that start from a person’s current age.',
    },
    {
      question: 'Should phone and video calls count?',
      answer:
        'Keep them as a separate number. This math counts days in the same place, because those are the ones distance limits. Calls have their own total, and it can be a big one: a call every week for twenty years is about 1,040 conversations.',
    },
    {
      question: 'What if the number makes me feel guilty?',
      answer:
        'A small number usually means you grew up and moved out, which was always the plan. If you’d like it to be bigger, choose one visit and put it on the calendar. If you have good reasons to keep your distance, the number doesn’t outrank them.',
    },
  ],
};
