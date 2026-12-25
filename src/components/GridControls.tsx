import { MONTHS } from '../lib/format';
import { WEEKS_PER_YEAR } from '../lib/life';
import { MAX_MILESTONES, MILESTONE_PRESETS, type Layer, type Milestone } from '../lib/share';
import { useStore } from '../lib/store';
import { useLife } from '../lib/useLife';
import { range, WordSelect } from './fields';

const LAYER_STYLE: Record<Layer, { label: string; swatch: string }> = {
  childhood: { label: 'Childhood', swatch: 'bg-sage' },
  school: { label: 'School', swatch: 'bg-ochre' },
  work: { label: 'Work', swatch: 'bg-clay' },
  milestones: { label: 'Milestones', swatch: 'bg-ink' },
};

export function LayerToggles() {
  const { life, setLife } = useStore();
  return (
    <div role="group" aria-label="Highlight parts of your life" className="flex flex-wrap gap-2">
      {(Object.keys(LAYER_STYLE) as Layer[]).map((layer) => {
        const on = life.show.includes(layer);
        const { label, swatch } = LAYER_STYLE[layer];
        return (
          <button
            key={layer}
            type="button"
            aria-pressed={on}
            onClick={() => setLife({ show: on ? life.show.filter((l) => l !== layer) : [...life.show, layer] })}
            className={`inline-flex min-h-11 items-center gap-2 rounded-[3px] border-[1.5px] px-3 font-display text-[0.9375rem] font-medium ${
              on ? 'border-ink' : 'border-line text-muted hover:border-muted'
            }`}
          >
            <span aria-hidden="true" className={`size-3 rounded-full ${on ? swatch : 'border-[1.5px] border-faint'}`} />
            {label}
          </button>
        );
      })}
    </div>
  );
}

const MONTH_OPTIONS = MONTHS.map((label, i) => ({ value: i + 1, label }));
/** Name and typical age, used to start each new milestone somewhere sensible. */
const SUGGESTIONS: [string, number][] = [
  ['Graduation', 22],
  ['New job', 27],
  ['Wedding', 32],
];

export function Milestones() {
  const { life, setLife } = useStore();
  const { marks, weeks } = useLife();
  const { milestones, birth } = life;
  const edit = (i: number, patch: Partial<Milestone>) =>
    setLife({ milestones: milestones.map((m, j) => (j === i ? { ...m, ...patch } : m)) });

  const add = () => {
    const [label, age] =
      SUGGESTIONS.find(([name]) => !milestones.some((m) => m.label === name)) ?? SUGGESTIONS[milestones.length]!;
    setLife({
      milestones: [...milestones, { label, y: birth.y + age, m: 6 }],
      show: life.show.includes('milestones') ? life.show : [...life.show, 'milestones'],
    });
  };

  return (
    <div>
      {milestones.length > 0 && (
        <ul className="mb-4 space-y-3">
          {milestones.map((milestone, i) => {
            const index = marks[i]!.index;
            const outside = index < 0 || index >= weeks.total;
            return (
              <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <input
                  className="word-input w-40"
                  aria-label={`Milestone ${i + 1} name`}
                  list="milestone-names"
                  maxLength={18}
                  autoComplete="off"
                  value={milestone.label}
                  onChange={(e) => edit(i, { label: e.target.value })}
                />
                <span className="inline-flex items-center gap-2">
                  <WordSelect
                    label={`Milestone ${i + 1} month`}
                    value={milestone.m}
                    options={MONTH_OPTIONS}
                    onChange={(m) => edit(i, { m })}
                  />
                  <WordSelect
                    label={`Milestone ${i + 1} year`}
                    value={milestone.y}
                    options={range(birth.y, birth.y + life.lifespan).map((y) => ({ value: y, label: String(y) }))}
                    onChange={(y) => edit(i, { y })}
                  />
                </span>
                <button
                  type="button"
                  className="link min-h-11 px-1 font-display text-[0.9375rem]"
                  aria-label={`Remove ${milestone.label || `milestone ${i + 1}`}`}
                  onClick={() => setLife({ milestones: milestones.filter((_, j) => j !== i) })}
                >
                  Remove
                </button>
                <span className="text-base text-muted">
                  {outside ? 'Outside this grid' : `Age ${Math.floor(index / WEEKS_PER_YEAR)}`}
                </span>
              </li>
            );
          })}
        </ul>
      )}
      <datalist id="milestone-names">
        {Object.values(MILESTONE_PRESETS).map((name) => (
          <option key={name} value={name} />
        ))}
      </datalist>
      {milestones.length < MAX_MILESTONES && (
        <button type="button" className="btn" onClick={add}>
          {milestones.length === 0 ? 'Add a milestone' : 'Add another'}
        </button>
      )}
    </div>
  );
}
