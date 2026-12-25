import type { ReactNode } from 'react';
import { countSeasons, countWeekends } from '../lib/dates';
import { count, percent } from '../lib/format';
import { useStore } from '../lib/store';
import { useLife } from '../lib/useLife';

function Tile({ className, value, label, children }: { className: string; value: string; label: string; children?: ReactNode }) {
  return (
    <div className={`flex min-w-0 flex-col justify-end rounded-[3px] p-5 sm:p-6 ${className}`}>
      <dt className="order-2 mt-3 text-base leading-snug sm:text-lg">{label}</dt>
      <dd className="figure order-1 text-[2.4rem] sm:text-6xl">{value}</dd>
      {children && <dd className="order-3 mt-2 text-base leading-snug opacity-90">{children}</dd>}
    </div>
  );
}

export function Metrics() {
  const { life, today } = useStore();
  const { weeks, end } = useLife();
  return (
    <dl className="grid grid-cols-2 gap-3 md:grid-cols-[1.35fr_1fr_1fr] md:grid-rows-2">
      <div className="col-span-2 flex min-h-56 min-w-0 flex-col justify-end rounded-[3px] bg-tile-clay p-5 text-tile-light sm:p-6 md:col-span-1 md:row-span-2 md:min-h-96">
        <dt className="order-2 mt-4 text-xl leading-snug">weeks left, counting this one</dt>
        <dd className="figure order-1 text-[5.5rem] lg:text-[8.5rem]">{count(weeks.left)}</dd>
        {weeks.beyond && (
          <dd className="order-3 mt-2 text-base">You’ve outlived this grid. Try a longer lifespan above.</dd>
        )}
      </div>
      <Tile className="col-span-2 bg-ink text-paper" value={count(weeks.lived)} label="weeks already lived">
        That’s {percent(weeks.percentLived)} of {count(weeks.total)}.
      </Tile>
      <Tile className="bg-tile-sage text-tile-light" value={count(countWeekends(today, end))} label="weekends left" />
      <Tile
        className="bg-tile-ochre text-tile-dark"
        value={count(countSeasons(today, end, 'summer', life.hemisphere))}
        label="summers left"
      />
    </dl>
  );
}
