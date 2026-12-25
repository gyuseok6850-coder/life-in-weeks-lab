import { describe, expect, it } from 'vitest';
import { FAQS, GUIDES } from './guides';
import { ROUTES } from './routes';

describe('routes', () => {
  it('lists 14 pages with unique paths, titles and descriptions', () => {
    expect(ROUTES).toHaveLength(14);
    for (const key of ['path', 'title', 'description'] as const) {
      expect(new Set(ROUTES.map((r) => r[key])).size).toBe(ROUTES.length);
    }
  });
  it('keeps titles and descriptions short enough for search results', () => {
    for (const { title, description } of ROUTES) {
      expect(title.length).toBeLessThanOrEqual(70);
      expect(description.length).toBeLessThanOrEqual(165);
    }
  });
  it('has one guide entry for every guide page', () => {
    const pages = ROUTES.map((r) => r.path).filter((p) => p.startsWith('/guides/'));
    expect(GUIDES.map((g) => g.path)).toEqual(pages);
  });
  it('keeps questions unique and free of markup', () => {
    const faqs = Object.values(FAQS).flat();
    expect(new Set(faqs.map((f) => f.question)).size).toBe(faqs.length);
    for (const { answer } of faqs) expect(answer).not.toMatch(/[<>]/);
  });
});
