import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import type { CalendarDate } from './lib/dates';

export { FAQS, GUIDES } from './guides';
export { NOT_FOUND, ROUTES } from './routes';

export function render(path: string, today: CalendarDate): string {
  return renderToString(
    <StrictMode>
      <App path={path} today={today} />
    </StrictMode>,
  );
}
