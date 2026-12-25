import { count, percent } from '../lib/format';
import type { FreeTime } from '../lib/life';

const WEEKS_PER_DOT = 10;
const ROWS = 8;
const MIN_COLUMNS = 28;

const PARTS = [
  { key: 'free', label: 'Free time', color: 'var(--clay)', swatch: 'bg-clay' },
  { key: 'sleep', label: 'Sleep', color: 'var(--ink)', swatch: 'bg-ink' },
  { key: 'work', label: 'Work', color: 'var(--ochre)', swatch: 'bg-ochre' },
  { key: 'commute', label: 'Commute', color: 'var(--sage)', swatch: 'bg-sage' },
  { key: 'chores', label: 'Chores and errands', color: 'var(--muted)', swatch: 'bg-muted' },
] as const;

/** The weeks that remain, sorted by where they go. One dot stands for ten weeks. */
export function FreeTimeChart({ time }: { time: FreeTime }) {
  const parts = PARTS.filter(({ key }) => time[key] > 0 || key === 'free');
  const dots = Math.ceil(time.left / WEEKS_PER_DOT);
  const columns = Math.max(MIN_COLUMNS, Math.ceil(dots / ROWS));

  // Round the running total, not each part, so the dots always add up.
  let sum = 0;
  let from = 0;
  const paths = parts.map((part) => {
    sum += time[part.key];
    const to = Math.min(dots, Math.round(sum / WEEKS_PER_DOT));
    let d = '';
    // Zero-length strokes with round caps draw as dots.
    for (let i = from; i < to; i++) d += `M${Math.floor(i / ROWS) + 0.5} ${(i % ROWS) + 0.5}h0`;
    from = to;
    return { ...part, d };
  });

  return (
    <div>
      <svg
        viewBox={`0 0 ${columns} ${ROWS}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Of ${count(time.left)} weeks left: ${parts
          .map((p) => `${p.label.toLowerCase()} ${count(time[p.key])}`)
          .join(', ')}.`}
      >
        {paths.map((p) => (
          <path key={p.key} d={p.d} fill="none" stroke={p.color} strokeWidth="0.76" strokeLinecap="round" />
        ))}
      </svg>
      <p className="mt-3 text-base text-muted">One dot is ten weeks.</p>
      <table className="mt-5 w-full font-display text-base sm:text-lg">
        <caption className="sr-only">Weeks left by how they are spent</caption>
        <thead className="sr-only">
          <tr>
            <th scope="col">Activity</th>
            <th scope="col">Weeks</th>
            <th scope="col">Share</th>
          </tr>
        </thead>
        <tbody>
          {parts.map((p) => (
            <tr key={p.key} className={`border-t border-line ${p.key === 'free' ? 'font-bold' : 'font-normal'}`}>
              <th scope="row" className="py-2.5 pr-3 text-left [font-weight:inherit]">
                <span aria-hidden="true" className={`mr-2.5 inline-block size-3 rounded-full ${p.swatch}`} />
                {p.label}
              </th>
              <td className="py-2.5 pr-3 text-right whitespace-nowrap tabular-nums">{count(time[p.key])} weeks</td>
              <td className="py-2.5 text-right whitespace-nowrap tabular-nums">
                {percent(time.left === 0 ? 0 : (time[p.key] / time.left) * 100)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
