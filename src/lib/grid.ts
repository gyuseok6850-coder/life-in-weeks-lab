import { phaseAt, SCHOOL_START_AGE, WEEKS_PER_YEAR, WORK_START_AGE, type Phase } from './life';
import type { Palette } from './palette';
import type { Layer } from './share';

export const DISPLAY_FONT = '"Archivo Variable", "Helvetica Neue", Arial, sans-serif';

/** Below this width the years run down the page instead of across it. */
export const LANDSCAPE_MIN_WIDTH = 600;
export const LANDSCAPE_BAND = 40;
export const PORTRAIT_GUTTER = 24;

export interface GridLayout {
  landscape: boolean;
  years: number;
  pitch: number;
  left: number;
  top: number;
  width: number;
  height: number;
  scale: number;
}

export function gridLayout(width: number, years: number, landscape: boolean, scale = 1): GridLayout {
  if (landscape) {
    const pitch = width / years;
    const top = LANDSCAPE_BAND * scale;
    return { landscape, years, pitch, left: 0, top, width, height: top + WEEKS_PER_YEAR * pitch, scale };
  }
  const left = PORTRAIT_GUTTER * scale;
  const pitch = (width - left) / WEEKS_PER_YEAR;
  return { landscape, years, pitch, left, top: 0, width, height: years * pitch, scale };
}

function cellCenter(l: GridLayout, index: number): { x: number; y: number } {
  const age = Math.floor(index / WEEKS_PER_YEAR);
  const week = index % WEEKS_PER_YEAR;
  const [col, row] = l.landscape ? [age, week] : [week, age];
  return { x: l.left + (col + 0.5) * l.pitch, y: l.top + (row + 0.5) * l.pitch };
}

export function cellAt(l: GridLayout, x: number, y: number): number | null {
  const col = Math.floor((x - l.left) / l.pitch);
  const row = Math.floor((y - l.top) / l.pitch);
  const [age, week] = l.landscape ? [col, row] : [row, col];
  if (age < 0 || age >= l.years || week < 0 || week >= WEEKS_PER_YEAR) return null;
  return age * WEEKS_PER_YEAR + week;
}

export interface GridMark {
  label: string;
  index: number;
}

export interface GridContent {
  retireAge: number;
  show: readonly Layer[];
  marks: readonly GridMark[];
  /** Index of the current week, or null when it falls outside the grid. */
  now: number | null;
  /** How many weeks to draw as lived. Differs from `now` while the fill animates. */
  filled: number;
  hover?: number | null;
}

const TAU = Math.PI * 2;

export function drawGrid(ctx: CanvasRenderingContext2D, l: GridLayout, content: GridContent, p: Palette): void {
  const { show, retireAge, filled } = content;
  const phaseColor: Record<Phase, string | null> = {
    childhood: show.includes('childhood') ? p.sage : null,
    school: show.includes('school') ? p.ochre : null,
    work: show.includes('work') ? p.clay : null,
    later: null,
  };

  // Lived weeks are large and solid, weeks ahead small and pale, so the split
  // still reads without color. One path per style keeps thousands of dots cheap.
  const lived = new Map<string, Path2D>();
  const ahead = new Map<string, Path2D>();
  const total = l.years * WEEKS_PER_YEAR;
  for (let i = 0; i < total; i++) {
    const color = phaseColor[phaseAt(Math.floor(i / WEEKS_PER_YEAR), retireAge)];
    const isLived = i < filled;
    const group = isLived ? lived : ahead;
    const key = color ?? (isLived ? p.ink : p.faint);
    let path = group.get(key);
    if (!path) group.set(key, (path = new Path2D()));
    const { x, y } = cellCenter(l, i);
    const r = l.pitch * (isLived ? 0.41 : 0.25);
    path.moveTo(x + r, y);
    path.arc(x, y, r, 0, TAU);
  }
  for (const [color, path] of ahead) {
    ctx.globalAlpha = color === p.faint ? 1 : 0.6;
    ctx.fillStyle = color;
    ctx.fill(path);
  }
  ctx.globalAlpha = 1;
  for (const [color, path] of lived) {
    ctx.fillStyle = color;
    ctx.fill(path);
  }

  drawAxis(ctx, l, phaseColor, retireAge, p);

  if (content.hover != null) ring(ctx, l, content.hover, p.ink, l.pitch * 0.75, 1.5 * l.scale);

  const tags: GridMark[] = [];
  if (show.includes('milestones')) {
    for (const mark of content.marks) {
      if (mark.index < 0 || mark.index >= total) continue;
      dot(ctx, l, mark.index, p.paper, l.pitch * 1.05);
      dot(ctx, l, mark.index, p.ink, l.pitch * 0.5);
      ring(ctx, l, mark.index, p.ink, l.pitch * 0.9, Math.max(1.25, l.pitch * 0.16));
      tags.push(mark);
    }
  }
  if (content.now !== null && content.now < total && filled >= content.now) {
    dot(ctx, l, content.now, p.paper, l.pitch * 1.25);
    dot(ctx, l, content.now, p.ink, l.pitch * 0.95);
    tags.unshift({ label: 'Now', index: content.now });
  }
  drawTags(ctx, l, tags, p);
}

function dot(ctx: CanvasRenderingContext2D, l: GridLayout, index: number, color: string, r: number) {
  const { x, y } = cellCenter(l, index);
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function ring(ctx: CanvasRenderingContext2D, l: GridLayout, index: number, color: string, r: number, width: number) {
  const { x, y } = cellCenter(l, index);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.stroke();
}

function drawAxis(
  ctx: CanvasRenderingContext2D,
  l: GridLayout,
  phaseColor: Record<Phase, string | null>,
  retireAge: number,
  p: Palette,
) {
  const s = l.scale;
  ctx.font = `500 ${11 * s}px ${DISPLAY_FONT}`;
  ctx.fillStyle = p.muted;
  ctx.textBaseline = 'alphabetic';

  if (!l.landscape) {
    ctx.textAlign = 'left';
    for (let age = 0; age < l.years; age += 10) {
      ctx.fillText(String(age), 0, Math.max(9 * s, (age + 0.5) * l.pitch + 4 * s));
    }
    return;
  }

  ctx.textAlign = 'center';
  for (let age = 0; age < l.years; age += 10) {
    ctx.fillText(String(age), Math.max(4 * s, (age + 0.5) * l.pitch), 33 * s);
  }
  ctx.textAlign = 'left';
  const spans: [Phase, string, number, number][] = [
    ['childhood', 'Childhood', 0, SCHOOL_START_AGE],
    ['school', 'School', SCHOOL_START_AGE, WORK_START_AGE],
    ['work', 'Work', WORK_START_AGE, Math.min(retireAge, l.years)],
  ];
  let labelEnd = 0;
  for (const [phase, label, from, to] of spans) {
    const color = phaseColor[phase];
    if (!color) continue;
    ctx.fillStyle = color;
    ctx.fillRect(from * l.pitch, 15 * s, (to - from) * l.pitch - 3 * s, 3 * s);
    ctx.fillStyle = p.ink;
    // Childhood is a narrow band. When its name runs over, the next one starts after it.
    const x = Math.max(from * l.pitch, labelEnd);
    ctx.fillText(label, x, 10 * s);
    labelEnd = x + ctx.measureText(label).width + 8 * s;
  }
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

const overlaps = (a: Box, b: Box, gap: number) =>
  a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

/**
 * Name tags beside marked weeks. Each takes the closest spot that covers no
 * other tag or marked week, with a line back to its dot if it had to move.
 */
function drawTags(ctx: CanvasRenderingContext2D, l: GridLayout, tags: GridMark[], p: Palette) {
  const s = l.scale;
  const h = 18 * s;
  ctx.font = `600 ${12 * s}px ${DISPLAY_FONT}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const markRadius = l.pitch * 1.1;
  const marks = tags.map((tag): Box => {
    const { x, y } = cellCenter(l, tag.index);
    return { x: x - markRadius, y: y - markRadius, w: markRadius * 2, h: markRadius * 2 };
  });

  const placed: Box[] = [];
  for (const tag of tags) {
    const { x: cx, y: cy } = cellCenter(l, tag.index);
    const w = ctx.measureText(tag.label).width + 12 * s;
    const reach = l.pitch * 1.4 + 2 * s;
    const right = Math.min(cx + reach, l.width - w);
    const left = Math.max(cx - reach - w, 0);
    const spots = [0, 1, -1, 2, -2, 3, -3, 4, -4].flatMap((n) => {
      const y = Math.min(l.height - h, Math.max(l.top, cy - h / 2 + n * (h + 3 * s)));
      return [right, left].map((x): Box => ({ x, y, w, h }));
    });
    const taken = [...marks, ...placed];
    const box = spots.find((spot) => !taken.some((other) => overlaps(spot, other, s))) ?? spots[0]!;
    placed.push(box);

    if (Math.abs(box.y + h / 2 - cy) > h / 2) {
      ctx.strokeStyle = p.ink;
      ctx.lineWidth = 1.5 * s;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(Math.min(box.x + w - 6 * s, Math.max(box.x + 6 * s, cx)), box.y + h / 2);
      ctx.stroke();
      dot(ctx, l, tag.index, p.ink, l.pitch * 0.5);
    }
  }

  // Tags go on last so that no line crosses a name.
  for (const [i, box] of placed.entries()) {
    ctx.fillStyle = p.ink;
    ctx.beginPath();
    ctx.roundRect(box.x, box.y, box.w, h, 3 * s);
    ctx.fill();
    ctx.fillStyle = p.paper;
    ctx.fillText(tags[i]!.label, box.x + 6 * s, box.y + h / 2 + 0.5 * s);
  }
}
