import type { ReactNode } from 'react';
import { FAQS, GUIDES, type GuidePath } from '../guides';

export function GuideList({ except }: { except?: GuidePath }) {
  return (
    <ul className="grid gap-x-12 md:grid-cols-2">
      {GUIDES.filter((g) => g.path !== except).map((g) => (
        <li key={g.path} className="border-t border-line py-4">
          <a href={g.path} className="link inline-block py-1 font-display text-xl leading-tight font-semibold">
            {g.title}
          </a>
          <p className="mt-1 text-muted">{g.blurb}</p>
        </li>
      ))}
    </ul>
  );
}

/** Title, article body, questions if the guide has any, and the way on to the other guides. */
export function GuideArticle({ path, children }: { path: GuidePath; children: ReactNode }) {
  const guide = GUIDES.find((g) => g.path === path)!;
  const faqs = FAQS[path];
  return (
    <>
      <article>
        <h1 className="headline max-w-4xl text-5xl sm:text-7xl">{guide.title}</h1>
        <div className="prose mt-10">
          {children}
          {faqs && (
            <>
              <h2>Common questions</h2>
              {faqs.map((f) => (
                <section key={f.question}>
                  <h3>{f.question}</h3>
                  <p className="mt-1.5">{f.answer}</p>
                </section>
              ))}
            </>
          )}
        </div>
      </article>
      <nav aria-labelledby="more-guides" className="mt-24">
        <h2 id="more-guides" className="headline mb-6 text-4xl">
          More guides
        </h2>
        <GuideList except={path} />
      </nav>
    </>
  );
}

export interface TableRow {
  label: string;
  cells: readonly string[];
  /** Background class of a color key shown before the label. */
  swatch?: string;
  strong?: boolean;
}

export function DataTable({
  caption,
  corner,
  columns,
  rows,
  highlight,
  align = 'right',
}: {
  caption: string;
  /** Heading of the label column. */
  corner: string;
  columns: readonly string[];
  rows: readonly TableRow[];
  /** Column to pick out, counting from 0. */
  highlight?: number;
  align?: 'left' | 'right';
}) {
  const cell = `py-2.5 pl-3 ${align === 'right' ? 'text-right tabular-nums' : 'text-left'}`;
  const picked = (i: number) => (i === highlight ? 'text-clay-text font-bold' : '');
  return (
    <table className="w-full font-display text-[0.875rem] leading-snug sm:text-base">
      <caption className="pb-3 text-left font-body text-base text-muted">{caption}</caption>
      <thead>
        <tr className="border-b-[1.5px] border-ink align-bottom">
          <th scope="col" className="py-2 text-left font-semibold">
            {corner}
          </th>
          {columns.map((c, i) => (
            <th key={c} scope="col" className={`${cell} font-semibold ${picked(i)}`}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className={`border-b border-line ${row.strong ? 'font-bold' : 'font-normal'}`}>
            <th scope="row" className="py-2.5 text-left [font-weight:inherit]">
              {row.swatch && <span aria-hidden="true" className={`mr-2 inline-block size-2.5 rounded-full ${row.swatch}`} />}
              {row.label}
            </th>
            {row.cells.map((value, i) => (
              <td key={columns[i]} className={`${cell} ${picked(i)}`}>
                {value}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A link to a source on another site. */
export function Source({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} rel="noopener">
      {children}
    </a>
  );
}
