import { PageTitle } from '../components/Layout';
import { PeopleCalculator, useKnownYears } from '../components/PeopleCalculator';
import { CopyLinkButton, SharedNotice } from '../components/ShareTools';
import { encodePeople } from '../lib/share';
import { useStore } from '../lib/store';

export function TimeWithParents() {
  const { person } = useStore();
  const known = useKnownYears();
  return (
    <>
      <PageTitle title="Time left with your parents">
        By the time you leave home, most of your days with your parents have already happened. Here is what’s still ahead.
      </PageTitle>
      <SharedNotice kind="person" />
      <PeopleCalculator />
      <div className="mt-10 flex flex-wrap items-center gap-x-5 gap-y-3">
        <CopyLinkButton solid params={() => encodePeople({ ...person, known })} />
        <p className="max-w-[46ch] text-base text-muted">
          The link holds the numbers in the sentence above and nothing else. No names or birth dates.
        </p>
      </div>

      <section className="prose mt-24">
        <h2>How this is worked out</h2>
        <p>
          Years left is the age you’re planning for minus their age now. Multiply that by the days you meet each year and you
          have the days left together. Multiply again by meals per visit and you have the meals.
        </p>
        <p>
          The bar compares those days with the ones you’ve already had. Each year under the same roof counts as 365 days.
          Every year since then counts as the number of days you meet now. If you used to visit more, or less, the real share
          will be a little different.
        </p>
        <h2>Why the number looks so small</h2>
        <p>
          Eighteen years at home is about 6,570 days. At ten days a year, it would take more than six centuries to match it.
          That gap is ordinary. It’s what happens when a child grows up and builds a life somewhere else.
        </p>
        <p>
          It also means small changes count for a lot. Going from ten days a year to twenty-two more than doubles what’s
          left. You can’t do much about the years, but you have a say in the visits.
        </p>
        <p>
          The <a href="/guides/time-with-aging-parents-math">guide to the math</a> compares three families, one living nearby, one
          in another city and one abroad.
        </p>
        <h2>Things that don’t need a flight</h2>
        <ul>
          <li>Put the next visit on the calendar before the current one ends.</li>
          <li>Cook one of their recipes together, and write it down while you do.</li>
          <li>Ask about a year of their life you know nothing about.</li>
          <li>Call while you walk. A regular ten minutes beats a perfect hour that never comes.</li>
        </ul>
        <p>
          To see your own years laid out the same way, try <a href="/">your life in weeks</a> or count your{' '}
          <a href="/remaining-summers">remaining summers</a>.
        </p>
      </section>
    </>
  );
}
