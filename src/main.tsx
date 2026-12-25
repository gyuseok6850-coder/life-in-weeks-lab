import { Analytics, type BeforeSendEvent } from '@vercel/analytics/react';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { localToday } from './lib/dates';
import { normalizePath } from './routes';
import './index.css';

/** Shared links carry entries in the query string, so analytics never sees it. */
const withoutQuery = (event: BeforeSendEvent) => ({ ...event, url: event.url.split(/[?#]/)[0]! });

// Prerendered pages used the build date. Hydrating with the same one keeps the
// markup identical; the store then switches to the visitor's own date.
const built = document.documentElement.dataset.built?.split('-').map(Number);
const today = built ? { y: built[0]!, m: built[1]!, d: built[2]! } : localToday();

const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const app = (
  <StrictMode>
    <App path={normalizePath(location.pathname)} today={today} />
    {!isLocal && <Analytics beforeSend={withoutQuery} />}
  </StrictMode>
);

const root = document.getElementById('root')!;
if (built) hydrateRoot(root, app);
else createRoot(root).render(app);
