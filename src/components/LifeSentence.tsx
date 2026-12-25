import { compareDates, daysInMonth } from '../lib/dates';
import { MONTHS } from '../lib/format';
import { LIFESPANS } from '../lib/share';
import { useStore } from '../lib/store';
import { Choice, numberOptions, range, Sentence, WordSelect } from './fields';

const MONTH_OPTIONS = MONTHS.map((label, i) => ({ value: i + 1, label }));
const LIFESPAN_OPTIONS = numberOptions(LIFESPANS);
const SLEEP_OPTIONS = numberOptions(range(4, 12, 0.5), (n) => `${n} hours`);
const WORK_OPTIONS = numberOptions(range(0, 80, 5), (n) => `${n} hours`);
const RETIRE_OPTIONS = numberOptions(range(40, 80));

export function BirthFields() {
  const { life, today, setLife } = useStore();
  const { birth } = life;
  const setBirth = (patch: Partial<typeof birth>) => {
    const next = { ...birth, ...patch };
    setLife({ birth: { ...next, d: Math.min(next.d, daysInMonth(next.y, next.m)) } });
  };
  const ahead = compareDates(birth, today) > 0;
  return (
    <>
      I was born on{' '}
      <WordSelect label="Birth month" value={birth.m} options={MONTH_OPTIONS} onChange={(m) => setBirth({ m })} />{' '}
      <WordSelect
        label="Birth day"
        value={birth.d}
        options={range(1, daysInMonth(birth.y, birth.m)).map((d) => ({ value: d, label: String(d) }))}
        onChange={(d) => setBirth({ d })}
      />{' '}
      <WordSelect
        label="Birth year"
        value={birth.y}
        options={range(today.y - 110, today.y)
          .reverse()
          .map((y) => ({ value: y, label: String(y) }))}
        onChange={(y) => setBirth({ y })}
      />
      . Show me{' '}
      <Choice
        label="Lifespan in years"
        value={life.lifespan}
        options={LIFESPAN_OPTIONS}
        onChange={(lifespan) => setLife({ lifespan })}
      />{' '}
      years.
      {ahead && (
        <span role="alert" className="block text-base leading-normal text-clay-text">
          That date hasn’t happened yet. Pick a birthday up to today.
        </span>
      )}
    </>
  );
}

export function RoutineFields() {
  const { life, setLife } = useStore();
  return (
    <>
      I sleep{' '}
      <WordSelect label="Sleep per night" value={life.sleep} options={SLEEP_OPTIONS} onChange={(sleep) => setLife({ sleep })} />{' '}
      a night and work{' '}
      <WordSelect label="Work per week" value={life.work} options={WORK_OPTIONS} onChange={(work) => setLife({ work })} /> a
      week until I’m{' '}
      <WordSelect label="Retirement age" value={life.retire} options={RETIRE_OPTIONS} onChange={(retire) => setLife({ retire })} />.
    </>
  );
}

export function LifeSentence({ routine = true }: { routine?: boolean }) {
  return (
    <Sentence>
      <BirthFields />
      {routine && (
        <>
          {' '}
          <RoutineFields />
        </>
      )}
    </Sentence>
  );
}
