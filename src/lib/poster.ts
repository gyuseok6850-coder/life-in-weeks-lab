import { DISPLAY_FONT, drawGrid, gridLayout, type GridContent } from './grid';
import type { Palette } from './palette';

export const POSTER_WIDTH = 1080;
export const POSTER_HEIGHT = 1350;
const BODY_FONT = '"Literata Variable", Georgia, serif';
const MARGIN = 72;

export interface PosterContent {
  years: number;
  grid: GridContent;
  /** Exactly three figures, left to right. */
  figures: { value: string; label: string }[];
}

/** Canvas text silently falls back if a web font has not loaded yet. */
export async function loadPosterFonts(): Promise<void> {
  await Promise.all([
    document.fonts.load(`700 80px ${DISPLAY_FONT}`),
    document.fonts.load(`500 20px ${DISPLAY_FONT}`),
    document.fonts.load(`400 28px ${BODY_FONT}`),
  ]);
}

export function drawPoster(canvas: HTMLCanvasElement, content: PosterContent, p: Palette): void {
  canvas.width = POSTER_WIDTH;
  canvas.height = POSTER_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const inner = POSTER_WIDTH - MARGIN * 2;

  ctx.fillStyle = p.paper;
  ctx.fillRect(0, 0, POSTER_WIDTH, POSTER_HEIGHT);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = p.ink;
  const title = 'This is my life in weeks';
  const titleFont = (size: number) => `700 semi-condensed ${size}px ${DISPLAY_FONT}`;
  ctx.font = titleFont(100);
  ctx.font = titleFont(Math.floor((100 * inner) / ctx.measureText(title).width));
  ctx.fillText(title, MARGIN - 4, 164);

  ctx.font = `400 30px ${BODY_FONT}`;
  ctx.fillStyle = p.muted;
  ctx.fillText(`One dot per week, ${content.years} years. The large dots are already lived.`, MARGIN, 222);

  const layout = gridLayout(inner, content.years, true, 1.7);
  ctx.save();
  // Longer lifespans give a shorter grid, so center it in its slot.
  ctx.translate(MARGIN, 278 + (680 - layout.height) / 2);
  drawGrid(ctx, layout, content.grid, p);
  ctx.restore();

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  const column = inner / 3;
  content.figures.slice(0, 3).forEach(({ value, label }, i) => {
    const x = MARGIN + column * i;
    ctx.fillStyle = p.ink;
    ctx.font = `700 semi-condensed 104px ${DISPLAY_FONT}`;
    ctx.fillText(value, x - 4, 1110);
    ctx.font = `400 30px ${BODY_FONT}`;
    ctx.fillStyle = p.muted;
    ctx.fillText(label, x, 1158);
  });

  drawMark(ctx, MARGIN, 1250, 34, p);
  ctx.fillStyle = p.ink;
  ctx.font = `700 36px ${DISPLAY_FONT}`;
  ctx.fillText('WeekMark', MARGIN + 50, 1279);
}

/** The logo: a three by three block of weeks with one marked. */
export function drawMark(ctx: CanvasRenderingContext2D, x: number, y: number, size: number, p: Palette) {
  const step = size / 3;
  for (let i = 0; i < 9; i++) {
    ctx.fillStyle = i === 4 ? p.clay : p.ink;
    ctx.beginPath();
    ctx.arc(x + ((i % 3) + 0.5) * step, y + (Math.floor(i / 3) + 0.5) * step, step * (i === 4 ? 0.5 : 0.34), 0, Math.PI * 2);
    ctx.fill();
  }
}

export function downloadCanvas(canvas: HTMLCanvasElement, filename: string): Promise<boolean> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) return resolve(false);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
      resolve(true);
    }, 'image/png');
  });
}
