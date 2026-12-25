import { FreeTimeChart } from '../components/FreeTimeChart';
import { LayerToggles, Milestones } from '../components/GridControls';
import { GuideList } from '../components/GuideParts';
import { Section } from '../components/Layout';
import { LifeGrid } from '../components/LifeGrid';
import { LifeSentence } from '../components/LifeSentence';
import { Metrics } from '../components/Metrics';
import { PeopleCalculator } from '../components/PeopleCalculator';
import { PosterMaker, SharedNotice } from '../components/ShareTools';
import { count, percent } from '../lib/format';
import { useLife } from '../lib/useLife';

export function Home() {
  const { afterSleepAndWork: time } = useLife();
  return (
    <>
      <SharedNotice kind="life" />
      <div className="grid gap-10 lg:grid-cols-[21.5rem_minmax(0,1fr)] lg:gap-14">
        <div>
          <h1 className="headline text-6xl lg:text-[4.75rem]">Your life in 4,000 weeks</h1>
          <div className="mt-6">
            <LifeSentence />
          </div>
        </div>
        <div className="min-w-0">
          <LifeGrid />
          <div className="mt-5">
            <LayerToggles />
          </div>
          <div className="mt-5">
            <Milestones />
          </div>
        </div>
      </div>

      <Section title="What the grid adds up to">
        <Metrics />
      </Section>

      <Section
        title={`${count(time.free)} weeks are really yours`}
        intro={
          <>
            Sleep and work come out of the weeks you have left. What remains is {percent(time.left ? (time.free / time.left) * 100 : 0)}{' '}
            of them, or about {count(time.free / 52)} years of waking, unscheduled time. The{' '}
            <a className="link text-ink" href="/sleep-work-breakdown">
              full breakdown
            </a>{' '}
            also counts commuting and chores.
          </>
        }
      >
        <FreeTimeChart time={time} />
      </Section>

      <Section
        title="Time left with people you love"
        intro="Weeks are the wrong unit for the people you see a few times a year. Count the days you’ll actually be in the same room."
      >
        <PeopleCalculator />
      </Section>

      <section className="mt-24 sm:mt-32">
        <PosterMaker />
      </section>

      <Section id="guides" title="Guides" intro="Short reads for after you’ve seen the grid.">
        <GuideList />
      </Section>

      <section className="prose mt-24 sm:mt-32">
        <h2>How the weeks are counted</h2>
        <p>
          Each year of life gets 52 dots, starting on your birthday. Eighty years makes 4,160 dots, which is where the
          familiar “4,000 weeks” comes from. A calendar year is a day or two longer than 52 weeks, so the last dot of each
          year takes in the spare days. That keeps every birthday at the start of its own line, leap years included.
          It’s also why you may see a few more weekends than weeks: weekends are counted on the real calendar.
        </p>
        <p>
          Childhood runs to age 6, school to 22, and work from there to the retirement age you pick. These are round
          numbers to orient you, so turn off any that don’t match your life.
        </p>
        <p>
          The lifespan is your choice, not a forecast. If the grid stirs something up, the{' '}
          <a href="/guides/how-to-read-your-life-in-weeks">guide to reading your life in weeks</a> has ideas for what to do
          with it.
        </p>
      </section>
    </>
  );
}
