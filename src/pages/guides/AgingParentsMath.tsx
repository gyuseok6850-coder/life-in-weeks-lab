import { DataTable, GuideArticle, Source } from '../../components/GuideParts';
import { count, percent } from '../../lib/format';
import { tailEnd } from '../../lib/guideMath';

const FAMILY = { childAge: 35, parentAge: 65, planUntil: 85 };
const EXAMPLES = [
  tailEnd({ ...FAMILY, visitsPerYear: 52, daysPerVisit: 1, hoursPerDay: 3 }),
  tailEnd({ ...FAMILY, visitsPerYear: 4, daysPerVisit: 3, hoursPerDay: 10 }),
  tailEnd({ ...FAMILY, visitsPerYear: 1, daysPerVisit: 14, hoursPerDay: 10 }),
];
const row = (label: string, value: (e: (typeof EXAMPLES)[number]) => string) => ({ label, cells: EXAMPLES.map(value) });

export function AgingParentsMath() {
  return (
    <GuideArticle path="/guides/time-with-aging-parents-math">
      <p className="text-xl leading-normal">
        If you see your mother twelve days a year, and you both have twenty more years, you have 240 days left together. The
        whole method is one multiplication. Doing it with care, and knowing what to do with the answer, takes a little longer.
      </p>
      <p className="rounded-[3px] bg-sheet p-5">
        <strong>Before the numbers:</strong> this is a way to reflect on how often you meet. It isn’t a prediction of how long
        anyone will live, and it knows nothing about your parents’ health. The ages in the examples were picked to keep the
        arithmetic easy to follow.
      </p>

      <h2>Where “the tail end” comes from</h2>
      <p>
        In December 2015 Tim Urban published a post called{' '}
        <Source href="https://waitbutwhy.com/2015/12/the-tail-end.html">“The Tail End”</Source> on his blog Wait But Why. As a
        child he had seen his parents nearly every day. As an adult living in another city, he saw them about ten days a year.
        When he added it all up, he found that by the end of high school he had already used 93 percent of the time he would ever
        spend with them in person.
      </p>
      <p>
        The name describes a shape. Most of the days sit together at the beginning, in one solid block of breakfasts, school
        runs and arguments about bedtime. The rest are strung out thinly over the decades that follow. Being in the tail doesn’t
        mean the end is close. It means the days are far apart.
      </p>

      <h2>How to work it out</h2>
      <ol>
        <li>
          <strong>Count days, not trips.</strong> A long weekend is three days. A Sunday lunch is one.
        </li>
        <li>
          <strong>Choose an age to plan for.</strong> Subtract your parent’s age today, and you have the years.
        </li>
        <li>
          <strong>Multiply.</strong> Days a year times years gives the days left together.
        </li>
        <li>
          <strong>Compare it with the past, if you want to.</strong> Eighteen years in the same home is about 6,570 days. Add
          the days you’ve spent together since you left.
        </li>
      </ol>
      <p>
        If your parents live apart, do it once for each of them. The numbers can be very different, and an average would hide
        that.
      </p>

      <h2>Nearby, another city, another country</h2>
      <p>
        Picture three families. In each one you’re 35, your mother is 65, and you’re planning for her to reach 85. In the first,
        you live nearby and have dinner together every week, for about three hours. In the second, you live in another city and
        visit four times a year for three days. In the third, you live in another country and go home once a year for two weeks.
        On longer visits, count ten waking hours a day together.
      </p>
      <DataTable
        caption="Twenty years, from 65 to 85"
        corner="Living"
        columns={['Nearby', 'Another city', 'Another country']}
        rows={[
          row('Days a year', (e) => count(e.daysPerYear)),
          row('Days left', (e) => count(e.daysLeft)),
          row('Separate visits left', (e) => count(e.visitsLeft)),
          row('Hours left', (e) => count(e.hoursLeft)),
          row('Share still ahead', (e) => percent(e.percentLeft)),
        ]}
      />
      <p>
        Counted in days, the family nearby is far ahead. Counted in hours, the three are surprisingly close. Two weeks under one
        roof holds a lot of breakfasts, and the family abroad ends up with nearly as many hours as the one that meets every
        week.
      </p>
      <p>
        Their difficulties aren’t the same, though. For the family abroad, each visit is one of twenty, so a single canceled
        flight matters. For the family nearby there are 1,040 dinners, and nothing marks out any one of them. Those are easy to
        skip, or to spend half listening. Living close solves the distance and leaves you with the attention.
      </p>

      <h2>What moves the number</h2>
      <p>You don’t get a say in the years, but you do in the visits, and small changes go a long way.</p>
      <ul>
        <li>In the second family, one more three-day visit a year adds 60 days over twenty years, a quarter more than before.</li>
        <li>In the first, one extra evening a month adds 240.</li>
        <li>
          In the third, staying for sixteen days instead of fourteen adds 40, without another airfare.
        </li>
      </ul>
      <p>
        Timing counts as well. Long trips tend to get harder with age, for the person traveling and for the person hosting. If
        there’s a journey you’ve talked about taking together, the early years are the easy ones to do it in.
      </p>

      <h2>Be gentle with the answer</h2>
      <p>
        Keep the figure to yourself, at least at first. “We have 240 days left” is a hard thing to hear across a dinner table.
        “I’d like to come more often. How’s March?” says the same thing and is much nicer to receive.
      </p>
      <p>
        There are times when this is the wrong tool. If a parent is seriously ill, averages and planning ages have nothing useful
        to say. Ask them what they’d like to do, and ask the people caring for them what’s realistic. If a parent has died, you
        may prefer to look only at the other end of the line. Those thousands of early days happened, and no later number takes
        anything away from them.
      </p>
      <p>
        When you’re ready to try your own figures, the <a href="/time-with-parents">time with parents calculator</a> takes their
        age, how often you meet and how many meals you share. It works for grandparents and old friends too.
      </p>
    </GuideArticle>
  );
}
