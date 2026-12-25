import type { ComponentType } from 'react';
import { Layout } from './components/Layout';
import type { CalendarDate } from './lib/dates';
import { StoreProvider } from './lib/store';
import { Guide } from './pages/Guide';
import { AgingParentsMath } from './pages/guides/AgingParentsMath';
import { FreeTimeAfterWork } from './pages/guides/FreeTimeAfterWork';
import { LifeAtThirty } from './pages/guides/LifeAtThirty';
import { MementoMoriGrid } from './pages/guides/MementoMoriGrid';
import { WeekendsLeft } from './pages/guides/WeekendsLeft';
import { Home } from './pages/Home';
import { RemainingSummers } from './pages/RemainingSummers';
import { SleepWorkBreakdown } from './pages/SleepWorkBreakdown';
import { About, Contact, NotFound, Privacy, Terms } from './pages/Static';
import { TimeWithParents } from './pages/TimeWithParents';
import type { ROUTES } from './routes';

const PAGES: Record<(typeof ROUTES)[number]['path'], ComponentType> = {
  '/': Home,
  '/time-with-parents': TimeWithParents,
  '/remaining-summers': RemainingSummers,
  '/sleep-work-breakdown': SleepWorkBreakdown,
  '/guides/how-to-read-your-life-in-weeks': Guide,
  '/guides/life-in-weeks-at-30': LifeAtThirty,
  '/guides/how-many-weekends-are-left': WeekendsLeft,
  '/guides/calculating-free-time-after-work': FreeTimeAfterWork,
  '/guides/time-with-aging-parents-math': AgingParentsMath,
  '/guides/memento-mori-grid-explained': MementoMoriGrid,
  '/about': About,
  '/privacy': Privacy,
  '/terms': Terms,
  '/contact': Contact,
};

export function App({ path, today }: { path: string; today: CalendarDate }) {
  const Page = Object.hasOwn(PAGES, path) ? PAGES[path as keyof typeof PAGES] : NotFound;
  return (
    <StoreProvider initialToday={today}>
      <Layout path={path}>
        <Page />
      </Layout>
    </StoreProvider>
  );
}
