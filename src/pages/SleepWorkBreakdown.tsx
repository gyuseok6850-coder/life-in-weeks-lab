import { numberOptions, range, WordSelect } from '../components/fields';
import { FreeTimeChart } from '../components/FreeTimeChart';
import { PageTitle } from '../components/Layout';
import { LifeSentence } from '../components/LifeSentence';
import { CopyLinkButton, SharedNotice } from '../components/ShareTools';
import { count, percent, plural } from '../lib/format';
import { encodeLife } from '../lib/share';
import { useStore } from '../lib/store';
import { useLife } from '../lib/useLife';

const COMMUTE_OPTIONS = numberOptions(range(0, 240, 10), (n) => (n === 0 ? 'no time' : `${n} minutes`));
const CHORE_OPTIONS = numberOptions(range(0, 8, 0.5), (n) => (n === 1 ? '1 hour' : `${n} hours`));
const WEEKS_OFF_OPTIONS = numberOptions(range(0, 26), (n) => (n === 1 ? '1 week' : `${n} weeks`));

export function SleepWorkBreakdown() {
  const { life, setLife } = useStore();
  const { weeks, afterEverything: time } = useLife();
  return (
    <>
      <PageTitle title="Your free time, after sleep and work">
        Most of the weeks ahead are already spoken for. Take out the big commitments and see what’s left to spend.
      </PageTitle>
      <SharedNotice kind="life" />
      <div className="grid gap-12 lg:grid-cols-[25rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <LifeSentence />
          <p className="text-lg leading-[2.9rem]">
            Commuting takes{' '}
            <WordSelect label="Commute per workday" value={life.commute} options={COMMUTE_OPTIONS} onChange={(commute) => setLife({ commute })} />{' '}
            each workday, there and back. Chores and errands take{' '}
            <WordSelect label="Chores per day" value={life.chores} options={CHORE_OPTIONS} onChange={(chores) => setLife({ chores })} /> a day. I
            get{' '}
            <WordSelect label="Time off per year" value={life.weeksOff} options={WEEKS_OFF_OPTIONS} onChange={(weeksOff) => setLife({ weeksOff })} />{' '}
            off a year.
          </p>
          <div className="mt-8">
            <CopyLinkButton solid params={() => encodeLife(life)} />
          </div>
          <p className="mt-3 text-base text-muted">
            The link holds your birth month, year and routine, never the day you were born.
          </p>
        </div>
        <div className="min-w-0">
          {weeks.beyond ? (
            <p className="text-xl">You’ve already passed this lifespan. Pick a longer one to see a breakdown.</p>
          ) : (
            <>
              <p>
                <span className="figure block text-7xl text-clay-text sm:text-9xl">{count(time.free)}</span>
                <span className="mt-4 block text-xl leading-snug">
                  free weeks out of {count(time.left)}. That’s {percent((time.free / time.left) * 100)} of the time you have
                  left, or about {plural(time.free / 52, 'year')} if you took it all at once.
                </span>
              </p>
              <div className="mt-10">
                <FreeTimeChart time={time} />
              </div>
            </>
          )}
        </div>
      </div>

      <section className="prose mt-24">
        <h2>How free time is counted</h2>
        <p>
          A week has 168 hours. For every week you have left, sleep comes out first, then work and commuting, then chores.
          Whatever remains is free time. The totals are shown in whole weeks of 168 hours, so one free week here means seven
          full days and nights with nothing booked.
        </p>
        <p>
          Work and commuting only count between age 22 and the retirement age you choose, and only in the weeks you aren’t
          on leave. Commuting assumes five workdays a week. Sleep and chores carry on for life.
        </p>
        <h2>Which change buys the most time</h2>
        <p>
          Try a few. Cutting a 60-minute commute to 20 frees about 160 hours a year, close to one full week. Retiring five
          years earlier often adds less than you’d expect, because sleep and chores still take their share of those years.
          Half an hour less housework a day adds up to more than a week each year, for life.
        </p>
        <p>
          Don’t take it out of sleep. It looks like the biggest block to raid, but the hours you gain are ones you’ll spend
          tired.
        </p>
        <p>
          Next, see the same weeks <a href="/">laid out on one grid</a>, or work out how many of them you’ll share{' '}
          <a href="/time-with-parents">with your parents</a>. To do the math for a single week, and compare office, shift and
          remote work, read <a href="/guides/calculating-free-time-after-work">how to calculate your free time after work</a>.
        </p>
      </section>
    </>
  );
}
