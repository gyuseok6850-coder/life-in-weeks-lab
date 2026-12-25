import { useState } from 'react';
import { numberOptions, Sentence, WordSelect } from '../../components/fields';
import { DataTable, GuideArticle, Source } from '../../components/GuideParts';
import { count } from '../../lib/format';
import { outlookAt } from '../../lib/guideMath';
import { LIFESPANS } from '../../lib/share';

const AGES = [25, 30, 35, 40];
const RETIRE_OPTIONS = numberOptions([55, 60, 65, 70]);
const HEALTHY_OPTIONS = numberOptions([60, 65, 70, 75, 80]);
const LIFESPAN_OPTIONS = numberOptions(LIFESPANS);

function AgeComparison() {
  const [retireAge, setRetireAge] = useState(65);
  const [healthyUntil, setHealthyUntil] = useState(70);
  const [lifespan, setLifespan] = useState(80);
  const columns = AGES.map((age) => outlookAt(age, { retireAge, healthyUntil, lifespan }));
  const row = (label: string, value: (o: (typeof columns)[number]) => string) => ({ label, cells: columns.map(value) });
  return (
    <div>
      <Sentence>
        Suppose I retire at <WordSelect label="Retirement age" value={retireAge} options={RETIRE_OPTIONS} onChange={setRetireAge} />, stay in good
        health until <WordSelect label="Healthy until age" value={healthyUntil} options={HEALTHY_OPTIONS} onChange={setHealthyUntil} /> and live to{' '}
        <WordSelect label="Lifespan" value={lifespan} options={LIFESPAN_OPTIONS} onChange={setLifespan} />.
      </Sentence>
      <div className="mt-6">
        <DataTable
          caption="What’s ahead on four different birthdays"
          corner="On turning"
          columns={AGES.map(String)}
          highlight={AGES.indexOf(30)}
          rows={[
            row('Weeks lived', (o) => count(o.weeksLived)),
            row('Weeks left', (o) => count(o.weeksLeft)),
            row('Weekends left', (o) => count(o.weekendsLeft)),
            row('Summers left', (o) => count(o.summersLeft)),
            row('Healthy decades', (o) => String(o.healthyDecades)),
            row('Weeks until retirement', (o) => count(o.weeksToRetirement)),
            row('Weeks after it', (o) => count(o.weeksRetired)),
          ]}
        />
      </div>
    </div>
  );
}

export function LifeAtThirty() {
  return (
    <GuideArticle path="/guides/life-in-weeks-at-30">
      <p className="text-xl leading-normal">
        On your 30th birthday you’ve lived 1,560 weeks. If you plan for 80, another 2,600 are still to come. People talk about
        turning 30 as if something were ending, but on a grid of weeks you aren’t even halfway down the page.
      </p>

      <h2>You’ve used less than it feels like</h2>
      <p>
        Thirty out of eighty years is 37.5 percent, which sounds like a lot. Most of it wasn’t yours to spend, though. You were
        a child, and then you were at school, and other people decided what a Tuesday looked like.
      </p>
      <p>
        So try counting only the weeks since you were 22, when a four-year degree usually ends. By 30 you’ve had about 416 of
        them, out of 3,016 between 22 and 80. That’s 14 percent. If you started work at 18, it’s 624 out of 3,224, or 19
        percent. Either way, more than four fifths of your adult weeks haven’t happened yet.
      </p>

      <h2>Compare 25, 30, 35 and 40</h2>
      <p>Change any underlined number to see how the columns move.</p>
      <AgeComparison />
      <p>
        Five years costs the same wherever you start: 260 weeks, or about 261 weekends. There’s no cliff at 30. The column is
        one ordinary step along from 25.
      </p>
      <p>
        The retirement setting does more than people expect. Move it from 65 to 60 and 260 weeks shift from the work row to the
        one below. At 30, that takes your weeks after work from 780 to 1,040, a third more. The table doesn’t say whether you
        can afford it, only how much time is at stake.
      </p>

      <h2>Plan around the healthy decades</h2>
      <p>
        Years left and good years left are different numbers. The World Health Organization tracks the second one as{' '}
        <Source href="https://www.who.int/data/gho/data/indicators/indicator-details/GHO/gho-ghe-hale-healthy-life-expectancy">
          healthy life expectancy
        </Source>
        , the years a person can expect to live in full health. Its estimate for the United States in 2021 was about 63.
      </p>
      <p>
        That figure is an average from birth, and it was taken during the pandemic, so don’t read it as your own end date.
        Anyone who has already reached 30 is past some of the risks it includes. The table starts from 70 because it’s round,
        and you can change it.
      </p>
      <p>
        With 70 as the marker, a 30-year-old has four healthy decades ahead. It helps to give them different jobs. Things that
        need strong knees or a tolerance for bad mattresses, like long hikes and months of cheap travel, belong in the first
        two. Gardening, choirs, languages and long lunches keep perfectly well for later.
      </p>

      <h2>Fifty summers, give or take</h2>
      <p>
        From 30 to 80 there are 50 summers and roughly 2,609 weekends. The weekends feel endless. The summers don’t, and that
        makes them the better unit for anything you do once a year.
      </p>
      <p>
        Take a yearly trip with old friends. Fifty is the ceiling, and new babies, new jobs and new cities all bring it down.
        If you manage half, that’s 25 trips. Knowing that, you might be quicker to answer the group chat. For the smaller unit,
        the <a href="/guides/how-many-weekends-are-left">weekend counter</a> also takes out the rainy and busy ones.
      </p>

      <h2>Questions worth ten minutes</h2>
      <p>Pick one or two. Writing the answer down works better than thinking about it.</p>
      <ul>
        <li>Your twenties held about 520 weeks. Which ten would you keep, and what do they have in common?</li>
        <li>What have you been calling “someday” that depends on a healthy body? Which summer could it have?</li>
        <li>Who do you see twice a year and wish you saw monthly?</li>
        <li>Which part of your week was chosen by a 22-year-old, and would you choose it again?</li>
        <li>If the next five years went exactly like the last five, what would you be sorry to have missed?</li>
      </ul>

      <h2>Use it for proportion, not deadlines</h2>
      <p>
        Nothing on the grid says what should be finished by 30. Its real use is scale. A two-year course is 104 weeks, or 4
        percent of what you have left at 30. Three months off between jobs is 13 weeks, half of one percent. Choices that feel
        enormous up close often turn out to be a short row of dots.
      </p>
      <p>
        It works the other way too. An hour a day on something you don’t enjoy looks like nothing, and over 50 years it comes
        to more than two years of days and nights.
      </p>
      <p>
        These columns start on a birthday and use round numbers. <a href="/">Put in your own birth date</a> to see the exact
        week you’re in, and mark the ones that mattered.
      </p>
    </GuideArticle>
  );
}
