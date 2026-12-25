import { Choice, Sentence } from '../components/fields';
import { PageTitle } from '../components/Layout';
import { BirthFields } from '../components/LifeSentence';
import { CopyLinkButton, SharedNotice } from '../components/ShareTools';
import { countChristmases, countSeasons, countWeekends, type Season } from '../lib/dates';
import { count } from '../lib/format';
import { encodeLife } from '../lib/share';
import { useStore } from '../lib/store';
import { useLife } from '../lib/useLife';

const HEMISPHERES = [
  { value: 'north', label: 'Northern' },
  { value: 'south', label: 'Southern' },
] as const;

/** One dot per occasion across a whole life: pale for past, solid for still to come. */
function Strip({ total, left, color }: { total: number; left: number; color: string }) {
  const dots = (from: number, to: number) => {
    let d = '';
    for (let i = from; i < to; i++) d += `M${(i % 46) + 0.5} ${Math.floor(i / 46) + 0.5}h0`;
    return d;
  };
  const past = Math.max(0, total - left);
  return (
    <svg viewBox={`0 0 46 ${Math.max(1, Math.ceil(total / 46))}`} className="block w-full" aria-hidden="true">
      <path d={dots(0, past)} stroke="var(--faint)" strokeWidth="0.42" strokeLinecap="round" />
      <path d={dots(past, total)} stroke={color} strokeWidth="0.78" strokeLinecap="round" />
    </svg>
  );
}

export function RemainingSummers() {
  const { life, today, setLife } = useStore();
  const { end, weeks } = useLife();
  const { birth, hemisphere } = life;
  const season = (name: Season) => ({
    left: countSeasons(today, end, name, hemisphere),
    total: countSeasons(birth, end, name, hemisphere),
  });
  const rows = [
    { label: 'summers', color: 'var(--ochre)', ...season('summer') },
    { label: 'autumns', color: 'var(--clay)', ...season('autumn') },
    { label: 'winters', color: 'var(--ink)', ...season('winter') },
    { label: 'springs', color: 'var(--sage)', ...season('spring') },
    {
      label: 'Christmases',
      color: 'var(--clay)',
      left: countChristmases(today, end),
      total: countChristmases(birth, end),
    },
  ];

  return (
    <>
      <PageTitle title="How many summers do you have left?">
        A year goes by fast, but a summer is something you can picture. Count the ones ahead, along with every other season.
      </PageTitle>
      <SharedNotice kind="life" />
      <div className="grid gap-12 lg:grid-cols-[21.5rem_minmax(0,1fr)] lg:gap-16">
        <div>
          <Sentence>
            <BirthFields /> I live in the{' '}
            <Choice
              label="Hemisphere"
              value={hemisphere}
              options={HEMISPHERES}
              onChange={(next) => setLife({ hemisphere: next })}
            />{' '}
            Hemisphere.
          </Sentence>
          <div className="mt-8 flex flex-wrap gap-3">
            <CopyLinkButton solid params={() => encodeLife(life)} />
          </div>
          <p className="mt-3 text-base text-muted">The link holds your birth month and year, never the day.</p>
        </div>

        <div className="min-w-0">
          {weeks.beyond && (
            <p className="mb-6 text-xl">You’ve already passed this lifespan. Pick a longer one to see a count.</p>
          )}
          <dl>
            <div className="flex flex-wrap items-baseline gap-x-4 pb-6">
              <dt className="order-2 text-xl">weekends left</dt>
              <dd className="figure text-7xl sm:text-9xl">{count(countWeekends(today, end))}</dd>
            </div>
            {rows.map((row) => (
              <div
                key={row.label}
                className="grid items-center gap-x-8 gap-y-3 border-t border-line py-5 sm:grid-cols-[13rem_minmax(0,1fr)]"
              >
                <div className="flex items-baseline gap-3">
                  <dt className="order-2 text-lg">{row.label}</dt>
                  <dd className="figure min-w-[1.2em] text-5xl">{count(row.left)}</dd>
                </div>
                <dd>
                  <Strip total={row.total} left={row.left} color={row.color} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-2 text-base text-muted">Pale dots are behind you. Solid ones are still to come.</p>
        </div>
      </div>

      <section className="prose mt-24">
        <h2>What counts as a season</h2>
        <p>
          Each season is three whole calendar months, the way weather services count them. In the Northern Hemisphere, summer
          is June through August. In the Southern Hemisphere, it’s December through February. If you’re partway through a
          season, it counts as one you still have. The same goes for a weekend, and for today if today is Christmas.
        </p>
        <h2>Spend them on purpose</h2>
        <p>
          Seasons are useful because they set limits. “Someday” has no end date, but if you have 45 summers left and want to
          hike with your kids while they still want to come, you might be talking about eight of them. Try giving the next
          summer one job: a trip, a skill, a person. Then do the same for the winter.
        </p>
        <p>
          If the next thing you wonder is how much of that time is free, the{' '}
          <a href="/sleep-work-breakdown">sleep and work breakdown</a> takes out the hours that are already spoken for. For a count that allows for rain and errands, use the{' '}
          <a href="/guides/how-many-weekends-are-left">weekend counter</a>.
        </p>
      </section>
    </>
  );
}
