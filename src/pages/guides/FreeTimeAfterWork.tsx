import { useState } from 'react';
import { Choice } from '../../components/fields';
import { DataTable, GuideArticle, Source } from '../../components/GuideParts';
import { JOB_WEEKS, weekHours, type WeekPattern } from '../../lib/guideMath';

const JOBS = [
  { value: 'office', label: '9-to-5', week: JOB_WEEKS.office },
  { value: 'shifts', label: 'Shifts', week: JOB_WEEKS.shifts },
  { value: 'remote', label: 'Remote', week: JOB_WEEKS.remote },
] as const satisfies readonly { value: string; label: string; week: WeekPattern }[];

type Job = (typeof JOBS)[number]['value'];
type Part = keyof WeekPattern | 'chosen';

const PARTS: { key: Part; label: string; color: string; swatch: string }[] = [
  { key: 'sleep', label: 'Sleep', color: 'var(--ink)', swatch: 'bg-ink' },
  { key: 'work', label: 'Work and breaks', color: 'var(--ochre)', swatch: 'bg-ochre' },
  { key: 'commute', label: 'Commute', color: 'var(--sage)', swatch: 'bg-sage' },
  { key: 'care', label: 'Meals and washing', color: 'var(--muted)', swatch: 'bg-muted' },
  { key: 'chores', label: 'Chores', color: 'var(--faint)', swatch: 'bg-faint' },
  { key: 'screens', label: 'Screens', color: 'color-mix(in srgb, var(--clay) 45%, var(--paper))', swatch: 'bg-[color-mix(in_srgb,var(--clay)_45%,var(--paper))]' },
  { key: 'chosen', label: 'Left to choose', color: 'var(--clay)', swatch: 'bg-clay' },
];

const hoursOf = (week: WeekPattern, key: Part) => (key === 'chosen' ? weekHours(week).chosen : week[key]);

/** One dot per hour, a row per day's worth. Rounds the running total so there are always 168. */
function WeekDots({ week, label }: { week: WeekPattern; label: string }) {
  let sum = 0;
  let from = 0;
  const paths = PARTS.map(({ key, color }) => {
    sum += hoursOf(week, key);
    const to = Math.round(sum);
    let d = '';
    for (let i = from; i < to; i++) d += `M${(i % 24) + 0.5} ${Math.floor(i / 24) + 0.5}h0`;
    from = to;
    return <path key={key} d={d} stroke={color} strokeWidth="0.76" strokeLinecap="round" />;
  });
  return (
    <svg
      viewBox="0 0 24 7"
      className="block w-full"
      role="img"
      aria-label={`${label} week of 168 hours: ${PARTS.map((p) => `${p.label.toLowerCase()} ${hoursOf(week, p.key)}`).join(', ')}.`}
    >
      {paths}
    </svg>
  );
}

function JobComparison() {
  const [job, setJob] = useState<Job>('office');
  const index = JOBS.findIndex((j) => j.value === job);
  const picked = JOBS[index]!;
  const row = (key: Part) => {
    const { label, swatch } = PARTS.find((p) => p.key === key)!;
    return { label, swatch, cells: JOBS.map((j) => String(hoursOf(j.week, key))) };
  };
  return (
    <div>
      <Choice label="Kind of job" value={job} options={JOBS} onChange={setJob} />
      <div className="mt-5">
        <WeekDots week={picked.week} label={picked.label} />
      </div>
      <p className="mt-3 text-base text-muted">One dot is one hour. Clay dots, pale and solid, are your open time.</p>
      <div className="mt-6">
        <DataTable
          caption="Hours in one working week"
          corner="Hours for"
          columns={JOBS.map((j) => j.label)}
          highlight={index}
          rows={[
            ...(['sleep', 'work', 'commute', 'care', 'chores'] as const).map(row),
            { label: 'Open time', cells: JOBS.map((j) => String(weekHours(j.week).open)), strong: true },
            row('screens'),
            { ...row('chosen'), strong: true },
          ]}
        />
      </div>
    </div>
  );
}

export function FreeTimeAfterWork() {
  return (
    <GuideArticle path="/guides/calculating-free-time-after-work">
      <p className="text-xl leading-normal">
        A week has 168 hours. Take away 40 for work and you’re left with 128, a figure that nobody with a job has ever
        recognized. This guide does the subtraction one line at a time, then runs it for three kinds of job.
      </p>

      <h2>Start with 168 and subtract</h2>
      <p>These are the lines for someone working nine to five in an office. Swap in your own as you go.</p>
      <ul>
        <li>
          <strong>Sleep, 56 hours.</strong> Eight hours a night. If you take a while to drift off, count the time in bed.
        </li>
        <li>
          <strong>Work, 42.5 hours.</strong> Forty paid hours plus a half-hour lunch you can’t really leave. Being on call and
          answering email after dinner belong here as well.
        </li>
        <li>
          <strong>Commute, 4.5 hours.</strong> That’s 27 minutes each way, five days a week, close to the average the{' '}
          <Source href="https://www.census.gov/topics/employment/commuting/guidance/acs-1yr.html">US Census Bureau</Source>{' '}
          reports. Time yours from door to door, parking included.
        </li>
        <li>
          <strong>Meals, washing and dressing, 12 hours.</strong> About an hour and three quarters a day.
        </li>
        <li>
          <strong>Chores and errands, 14 hours.</strong> Two hours a day, which is the average for household activities in the{' '}
          <Source href="https://www.bls.gov/news.release/atus.nr0.htm">American Time Use Survey</Source>.
        </li>
      </ul>
      <p>
        That leaves 39 hours of open time. Spread evenly it would be five and a half hours a day. It never is spread evenly:
        weekdays get a tired slice at the end, and the weekend gets most of the rest.
      </p>

      <h2>Then look at the screens</h2>
      <p>
        In the same survey, watching TV averaged 2.6 hours a day in 2025. That’s about 18 hours a week, nearly half of the 39.
        The average covers everyone aged 15 and over, retired people included, so a full-time worker may well watch less. Your
        phone keeps its own weekly total, and it’s usually a surprise.
      </p>
      <p>
        Screen time isn’t wasted time. A film you’ve looked forward to all week is leisure by any definition. The reason to give
        it a separate line is to tell apart the hours you picked from the ones that just went. With all 18 taken out, 21 hours
        remain, or three a day. Those are the hours that can still become something else.
      </p>

      <h2>Three jobs, the same 168 hours</h2>
      <JobComparison />
      <p>
        The shift column is three 12-hour shifts, with half an hour of handover each and three trips to work. It also has six
        extra hours for sleep and recovery. The remote column is the office job with no commute and an hour less spent getting
        ready, but two hours more work.
      </p>
      <p>
        That last adjustment comes from research. A{' '}
        <Source href="https://www.nber.org/papers/w30866">study of workers in 27 countries</Source> found that working from home
        saved 72 minutes of commuting a day on average, and that people gave about 40 percent of the time they saved back to
        their jobs.
      </p>

      <h2>What the table doesn’t show</h2>
      <p>
        The totals are closer than the jobs feel. Working remotely gains three and a half hours of open time, less than the
        commute it removes. Shift work even comes out an hour ahead of the office.
      </p>
      <p>
        What’s missing is when those hours fall. Four days off sounds generous until two of them are a Tuesday and a Wednesday
        and everyone you know is at work. Night shifts have another cost. In a{' '}
        <Source href="https://www.cdc.gov/mmwr/preview/mmwrhtml/mm6116a2.htm">CDC survey from 2010</Source>, 44 percent of night
        workers slept six hours or less, compared with 29 percent of day workers. If you work nights, treat recovery as part of
        the job when you count, because it is.
      </p>
      <p>
        Remote work hides its cost in the edges. With no trip home to end the day, work can spread into the evening in pieces
        too small to notice. If you’re not sure whether it has, write down when you first and last looked at a work message
        yesterday.
      </p>

      <h2>Do it for your own week</h2>
      <ol>
        <li>Use last week, not an ideal one. Your calendar and phone will remember most of it.</li>
        <li>Fill in sleep, work, travel, meals and chores, in that order.</li>
        <li>
          Add a line for anything this table leaves out, such as children, caring for a relative, study or a second job.
          Parents of small children may land close to zero. That’s a full week, not a planning failure.
        </li>
        <li>Subtract screens last, and only the time you wouldn’t choose again.</li>
        <li>Divide what’s left by seven, then compare it with how yesterday really went.</li>
      </ol>

      <h2>Finding one more hour</h2>
      <p>
        Weekly changes are worth more than they look because they repeat. One hour a week is 52 hours a year, which is six and a
        half working days. Doing the office job from home one day a week saves 54 minutes of travel, or about 43 hours over 48
        working weeks. Moving the food shop from Saturday noon to a quiet weeknight might save half an hour, and it gives you
        back the middle of a Saturday.
      </p>
      <p>
        Then decide where the hour goes before you free it up. Time saved without a plan usually ends up on the screens line.
      </p>
      <p>
        To see what this week adds up to over a lifetime, use the <a href="/sleep-work-breakdown">sleep and work breakdown</a>. It
        runs the same subtraction across every week you have left, including the ones after you retire. For the part that falls
        on Saturdays and Sundays, try the <a href="/guides/how-many-weekends-are-left">weekend counter</a>.
      </p>
    </GuideArticle>
  );
}
