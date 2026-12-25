import { useEffect, useState } from 'react';
import { numberOptions, range, Sentence, WordNumber, WordSelect } from '../../components/fields';
import { GuideArticle } from '../../components/GuideParts';
import { count, plural } from '../../lib/format';
import { openWeekends, weekendsBetweenAges } from '../../lib/guideMath';
import { useLife } from '../../lib/useLife';

const TARGET_OPTIONS = numberOptions(range(50, 100, 5));
const SHARE_OPTIONS = numberOptions([10, 5, 4, 3, 2], (n) => `1 in ${n}`);
const WEEKENDS_PER_DOT = 10;
const COLUMNS = 46;

function Toggle({ on, onChange, children }: { on: boolean; onChange: (on: boolean) => void; children: string }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      className={`inline-flex min-h-11 items-center gap-2 rounded-[3px] border-[1.5px] px-3 font-display text-[0.9375rem] font-medium ${
        on ? 'border-ink' : 'border-line text-muted hover:border-muted'
      }`}
    >
      <span aria-hidden="true" className={`size-3 rounded-full ${on ? 'bg-ink' : 'border-[1.5px] border-faint'}`} />
      {children}
    </button>
  );
}

function CopySummary({ text }: { text: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'blocked'>('idle');
  useEffect(() => setStatus('idle'), [text]);
  useEffect(() => {
    if (status !== 'copied') return;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`${text} ${location.origin}${location.pathname}`);
      setStatus('copied');
    } catch {
      setStatus('blocked');
    }
  };
  return (
    <div className="mt-8 rounded-[3px] bg-sheet p-5">
      <p>{text}</p>
      <button type="button" className="btn mt-4 min-w-36" onClick={copy}>
        <span aria-live="polite">{status === 'copied' ? 'Summary copied' : 'Copy summary'}</span>
      </button>
      {status === 'blocked' && (
        <p role="alert" className="mt-3 text-base">
          Your browser blocked copying. Select the text above and copy it by hand.
        </p>
      )}
    </div>
  );
}

function WeekendCounter() {
  const { weeks } = useLife();
  // Starts from the birthday entered elsewhere on the site, until the visitor types an age here.
  const [ownAge, setOwnAge] = useState<number | null>(null);
  const [target, setTarget] = useState(75);
  const [rainy, setRainy] = useState(true);
  const [busy, setBusy] = useState(true);
  const [rainyShare, setRainyShare] = useState(4);
  const [busyShare, setBusyShare] = useState(3);

  const age = Math.min(ownAge ?? weeks.age, 99);
  const total = weekendsBetweenAges(age, target);
  const open = openWeekends(total, rainy ? 1 / rainyShare : 0, busy ? 1 / busyShare : 0);
  const discounted = rainy || busy;
  const lost = rainy && busy ? 'rainy and busy' : rainy ? 'rainy' : 'busy';

  const dots = Math.ceil(total / WEEKENDS_PER_DOT);
  const openDots = Math.round(open / WEEKENDS_PER_DOT);
  const draw = (from: number, to: number) => {
    let d = '';
    for (let i = from; i < to; i++) d += `M${(i % COLUMNS) + 0.5} ${Math.floor(i / COLUMNS) + 0.5}h0`;
    return d;
  };

  const summary = discounted
    ? `Between ${age} and ${target} there are about ${plural(total, 'weekend')}. Take out the ${lost} ones and I have about ${count(open)} left to use.`
    : `Between ${age} and ${target} I have about ${plural(total, 'weekend')} left.`;

  return (
    <div>
      <Sentence>
        I’m <WordNumber label="Your age" value={age} min={0} max={99} onChange={setOwnAge} /> and I’d like to stay active until{' '}
        <WordSelect label="Active until age" value={target} options={TARGET_OPTIONS} onChange={setTarget} />.
        {rainy && (
          <>
            {' '}
            Rain spoils <WordSelect label="Share of rainy weekends" value={rainyShare} options={SHARE_OPTIONS} onChange={setRainyShare} />{' '}
            weekends.
          </>
        )}
        {busy && (
          <>
            {' '}
            Work and errands take <WordSelect label="Share of busy weekends" value={busyShare} options={SHARE_OPTIONS} onChange={setBusyShare} />.
          </>
        )}
      </Sentence>
      <div role="group" aria-label="Weekends to leave out" className="mt-5 flex flex-wrap gap-3">
        <Toggle on={rainy} onChange={setRainy}>
          Leave out rainy ones
        </Toggle>
        <Toggle on={busy} onChange={setBusy}>
          Leave out busy ones
        </Toggle>
      </div>

      {total === 0 ? (
        <p className="mt-8 text-xl leading-snug">You’ve already reached that age. Pick a later one to see a count.</p>
      ) : (
        <>
          <p className="mt-8" aria-live="polite">
            <span className="figure block text-7xl text-clay-text sm:text-8xl">{count(open)}</span>
            <span className="mt-3 block text-xl leading-snug">
              {discounted ? `open weekends, out of ${count(total)} on the calendar` : 'weekends left on the calendar'}
            </span>
          </p>
          <svg viewBox={`0 0 ${COLUMNS} ${Math.ceil(dots / COLUMNS)}`} className="mt-6 block w-full" aria-hidden="true">
            <path d={draw(0, openDots)} stroke="var(--clay)" strokeWidth="0.78" strokeLinecap="round" />
            <path d={draw(openDots, dots)} stroke="var(--faint)" strokeWidth="0.5" strokeLinecap="round" />
          </svg>
          <p className="mt-3 text-base text-muted">
            One dot is ten weekends.{discounted && ` The pale ones are lost to ${rainy && busy ? 'rain or errands' : rainy ? 'rain' : 'errands'}.`}
          </p>
          <CopySummary text={summary} />
        </>
      )}
    </div>
  );
}

export function WeekendsLeft() {
  return (
    <GuideArticle path="/guides/how-many-weekends-are-left">
      <p className="text-xl leading-normal">
        Someone who is 31 and hopes to stay active until 75 has about 2,296 weekends left. If rain spoils one in four and errands
        swallow one in three, half of them are gone before anyone makes a plan. Put in your own numbers.
      </p>
      <WeekendCounter />

      <h2>What the counter assumes</h2>
      <p>None of these settings is a measurement. They’re guesses you can adjust, and it helps to know what each one does.</p>
      <ul>
        <li>
          <strong>The active age is yours to choose.</strong> It isn’t a life expectancy. Think of it as the last age at which
          you’d still happily do what you like doing on a Saturday.
        </li>
        <li>
          <strong>Rain means a weekend you’d call spoiled.</strong> One in four is only a starting point. It’s too high for
          Phoenix and probably too low for Glasgow.
        </li>
        <li>
          <strong>Busy means spoken for.</strong> Work, moving house, deep cleaning, the weddings of people you barely know.
        </li>
        <li>
          <strong>The two can overlap.</strong> Some busy weekends would have been wet anyway, so the counter doesn’t subtract
          them twice. That’s why one in four and one in three leaves half, and not five twelfths.
        </li>
        <li>
          <strong>Every weekend counts the same.</strong> A weekend at 35 and one at 74 each get one tenth of a dot, though they
          may not feel alike.
        </li>
      </ul>

      <h2>Find your real busy number</h2>
      <p>
        Most people guess this one badly, and in both directions. You can check it in five minutes. Open your calendar and your
        photos, go back over the last eight weekends, and sort them into three piles: open, spoken for, and can’t remember.
      </p>
      <p>
        If three of the eight were spoken for, that’s a little over one in three. The third pile is worth a look too. Those
        weekends weren’t taken by anything. They were open, and they went by without leaving a mark. For a lot of people it’s the
        biggest pile of the three, and it’s the easiest one to do something about.
      </p>

      <h2>What an open weekend is worth</h2>
      <p>
        In the example at the top, 1,148 open weekends over 44 years works out at 26 a year, or one every other week. That’s a
        more useful number than the total, because you can picture it.
      </p>
      <p>
        Twenty-six goes quickly. Visiting old friends takes one. So does a camping trip, a birthday in another city, or helping
        your brother paint his kitchen. If you want some of them to go to particular things, name about six for the coming year
        and put them on the calendar now. Leave the other twenty alone.
      </p>

      <h2>Rain only takes the ones you let it</h2>
      <p>
        Turn off the rain setting and the example gains 383 weekends. Nothing about the weather has changed. The only difference
        is whether a wet Saturday counts as lost.
      </p>
      <p>
        A wet weekend ruins a hike, but it’s a good one for a slow stew, a museum, a long phone call or the box of photos you’ve
        meant to sort since the last move. Keep a short list of things that are better indoors. When the forecast turns, you
        swap plans instead of canceling them.
      </p>

      <h2>You don’t have to fill them</h2>
      <p>
        A count like this can make an empty Sunday look like a mistake. It isn’t one. Doing nothing on purpose is a perfectly
        good use of a weekend, and a year with 26 big plans in it would wear anybody out. The counter is there to help you notice
        the weekends you’d be sorry to lose. The rest can look after themselves.
      </p>
      <p>
        Weekends are one unit among several. For trips and traditions, <a href="/remaining-summers">count summers</a> instead.
        For evenings, see <a href="/guides/calculating-free-time-after-work">how much free time is left after work</a>. And if
        you’d like all of it on one page, there’s <a href="/">your life in weeks</a>.
      </p>
    </GuideArticle>
  );
}
