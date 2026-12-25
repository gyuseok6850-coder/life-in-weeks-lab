import type { ReactNode } from 'react';
import { toggleTheme } from '../lib/theme';

const FOOTER = [
  { href: '/about', label: 'About' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/terms', label: 'Terms' },
  { href: '/contact', label: 'Contact' },
];

const NAV = [
  { href: '/', label: 'Life in weeks' },
  { href: '/time-with-parents', label: 'Time with parents' },
  { href: '/remaining-summers', label: 'Summers left' },
  { href: '/sleep-work-breakdown', label: 'Free time' },
  { href: '/#guides', label: 'Guides' },
];

function Mark() {
  return (
    <svg viewBox="0 0 30 30" className="size-7" aria-hidden="true">
      {Array.from({ length: 9 }, (_, i) => (
        <circle
          key={i}
          cx={5 + (i % 3) * 10}
          cy={5 + Math.floor(i / 3) * 10}
          r={i === 4 ? 5 : 3.4}
          fill={i === 4 ? 'var(--clay)' : 'var(--ink)'}
        />
      ))}
    </svg>
  );
}

function NavLinks({ path, className }: { path: string; className: string }) {
  return NAV.map(({ href, label }) => (
    <a
      key={href}
      href={href}
      aria-current={href === path ? 'page' : label === 'Guides' && path.startsWith('/guides/') ? 'true' : undefined}
      // On the home page the guides link only scrolls, so the phone menu has to close itself.
      onClick={(e) => e.currentTarget.closest('details')?.removeAttribute('open')}
      className={`${className} decoration-clay decoration-2 underline-offset-[0.4em] hover:underline aria-[current]:underline`}
    >
      {label}
    </a>
  ));
}

export function Layout({ path, children }: { path: string; children: ReactNode }) {
  return (
    <div className="mx-auto max-w-[76rem] px-5 sm:px-8">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:text-paper">
        Skip to content
      </a>
      <header className="relative flex items-center gap-6 py-4">
        <a href="/" className="mr-auto inline-flex min-h-11 items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <Mark />
          WeekMark
        </a>
        <nav aria-label="Main" className="hidden gap-6 font-display text-[0.9375rem] font-medium lg:flex">
          <NavLinks path={path} className="py-2" />
        </nav>
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Switch between light and dark theme"
          className="inline-flex size-11 items-center justify-center rounded-[3px] hover:bg-sheet"
        >
          <svg viewBox="0 0 24 24" className="size-6" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="12" cy="12" r="8" />
            <path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" />
          </svg>
        </button>
        <details className="group lg:hidden">
          <summary className="flex min-h-11 list-none items-center rounded-[3px] px-2 font-display font-semibold hover:bg-sheet [&::-webkit-details-marker]:hidden">
            Menu
          </summary>
          <nav
            aria-label="Main"
            className="absolute inset-x-0 top-full z-10 flex flex-col rounded-[3px] border-[1.5px] border-ink bg-paper px-5 py-3 font-display text-lg font-medium"
          >
            <NavLinks path={path} className="py-2.5" />
          </nav>
        </details>
      </header>
      <main id="main" className="pt-6 pb-24 sm:pt-10">
        {children}
      </main>
      <footer className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 border-t border-line py-8 text-base text-muted">
        <p className="max-w-[52ch]">Everything you enter is worked out in your browser. An estimate to think with, not a prediction.</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 font-display text-[0.9375rem]">
          {FOOTER.map(({ href, label }) => (
            <a key={href} className="link py-2" href={href}>
              {label}
            </a>
          ))}
        </nav>
      </footer>
    </div>
  );
}

export function PageTitle({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-10 max-w-3xl sm:mb-12">
      <h1 className="headline text-5xl sm:text-7xl">{title}</h1>
      <p className="mt-5 max-w-[58ch] text-xl leading-snug text-muted">{children}</p>
    </div>
  );
}

export function Section({ id, title, intro, children }: { id?: string; title: string; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="mt-24 sm:mt-32">
      <h2 className="headline max-w-3xl text-4xl sm:text-5xl">{title}</h2>
      {intro && <p className="mt-4 max-w-[60ch] text-muted">{intro}</p>}
      <div className="mt-8 sm:mt-10">{children}</div>
    </section>
  );
}
