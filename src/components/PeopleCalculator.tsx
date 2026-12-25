import { count, percent, plural } from '../lib/format';
import { timeTogether } from '../lib/people';
import { type Who } from '../lib/share';
import { useStore } from '../lib/store';
import { useLife } from '../lib/useLife';
import { numberOptions, range, Sentence, WordNumber, WordSelect } from './fields';

/** Wording for each person, so every sentence below stays grammatical. */
const PEOPLE: Record<Who, { name: string; subject: string; object: string; is: string; reach: string }> = {
  mom: { name: 'my mom', subject: 'She', object: 'her', is: 'is', reach: 'reaches' },
  dad: { name: 'my dad', subject: 'He', object: 'him', is: 'is', reach: 'reaches' },
  parents: { name: 'my parents', subject: 'They', object: 'them', is: 'are', reach: 'reach' },
  grandparent: { name: 'my grandparent', subject: 'They', object: 'them', is: 'are', reach: 'reach' },
  friend: { name: 'a close friend', subject: 'They', object: 'them', is: 'are', reach: 'reach' },
};
const WHO_OPTIONS = (Object.keys(PEOPLE) as Who[]).map((value) => ({ value, label: PEOPLE[value].name }));
const LIFESPAN_OPTIONS = numberOptions(range(70, 110, 5));

/** Years known defaults to the visitor's own age, which only makes sense for family. */
export function useKnownYears(): number {
  const { person } = useStore();
  const { weeks } = useLife();
  return Math.min(person.known ?? weeks.age, person.age);
}

/** Daily visits can run to seven digits, which must still fit half a phone screen. */
function figureSize(text: string): string {
  if (text.length <= 5) return 'text-6xl sm:text-8xl';
  return text.length <= 7 ? 'text-[2.6rem] sm:text-7xl' : 'text-[1.7rem] sm:text-5xl';
}

export function PeopleCalculator() {
  const { person, setPerson } = useStore();
  const known = useKnownYears();
  const who = PEOPLE[person.who];
  const yours = who.name.replace(/^my/, 'your');

  const input = {
    theirAge: person.age,
    theirLifespan: person.lifespan,
    visitsPerYear: person.visits,
    mealsPerVisit: person.meals,
    yearsKnown: known,
    yearsTogether: person.together,
  };
  const result = timeTogether(input);
  const size = figureSize(count(Math.max(result.visitsLeft, result.mealsLeft)));
  const extra = timeTogether({ ...input, visitsPerYear: person.visits + 12 }).visitsLeft - result.visitsLeft;

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
      <Sentence>
        I want more time with{' '}
        <WordSelect
          label="Person"
          value={person.who}
          options={WHO_OPTIONS}
          onChange={(next) =>
            // Most people grew up with their parents, but not with a grandparent or a friend.
            setPerson({
              who: next,
              together: next === 'grandparent' || next === 'friend' ? 0 : 18,
              known: next === 'friend' ? 10 : null,
            })
          }
        />
        . {who.subject} {who.is} <WordNumber label="Their age" value={person.age} min={0} max={110} onChange={(age) => setPerson({ age })} />{' '}
        now, and I’ll plan for {who.object} reaching{' '}
        <WordSelect label="Their expected lifespan" value={person.lifespan} options={LIFESPAN_OPTIONS} onChange={(lifespan) => setPerson({ lifespan })} />. We
        see each other on{' '}
        <WordNumber label="Days together per year" value={person.visits} min={0} max={365} onChange={(visits) => setPerson({ visits })} /> days a
        year and share{' '}
        <WordNumber label="Meals per visit" value={person.meals} min={0} max={50} onChange={(meals) => setPerson({ meals })} /> meals each time.
        We’ve known each other for{' '}
        <WordNumber label="Years known" value={known} min={0} max={110} onChange={(n) => setPerson({ known: n })} /> years and lived together
        for <WordNumber label="Years lived together" value={person.together} min={0} max={110} onChange={(together) => setPerson({ together })} /> of
        them.
      </Sentence>

      <div aria-live="polite">
        {result.beyond ? (
          <p className="text-xl leading-snug">
            {who.subject} {who.is} already past the age you picked, so every visit from here is extra. Choose a higher age to
            see a count.
          </p>
        ) : (
          <>
            <dl className="grid grid-cols-2 gap-6">
              <div className="flex flex-col">
                <dt className="order-2 mt-2 leading-snug">{result.visitsLeft === 1 ? 'day' : 'days'} together left</dt>
                <dd className={`figure text-clay-text ${size}`}>{count(result.visitsLeft)}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="order-2 mt-2 leading-snug">{result.mealsLeft === 1 ? 'meal' : 'meals'} left to share</dt>
                <dd className={`figure ${size}`}>{count(result.mealsLeft)}</dd>
              </div>
            </dl>
            <div aria-hidden="true" className="mt-8 flex h-9 gap-[3px]">
              <div className="min-w-0 rounded-l-[3px] bg-ink" style={{ flex: `${100 - result.percentLeft} 1 0` }} />
              <div className="min-w-1.5 rounded-r-[3px] bg-clay" style={{ flex: `${result.percentLeft} 1 0` }} />
            </div>
            <div aria-hidden="true" className="mt-2 flex justify-between gap-4 text-base text-muted">
              <span>already shared</span>
              <span>still ahead</span>
            </div>
            <p className="mt-6 text-xl leading-snug">
              Of all the days you and {yours} will spend together, {percent(result.percentLeft)}{' '}
              {result.percentLeft > 0 && result.percentLeft < 1 ? 'is' : 'are'} still ahead of you.
            </p>
            {extra > 0 && (
              <p className="mt-3 text-muted">
                One more visit a month would add {plural(extra, 'day')} before {who.subject.toLowerCase()} {who.reach}{' '}
                {person.lifespan}.
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
