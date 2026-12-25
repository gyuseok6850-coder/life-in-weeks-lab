import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { compareDates } from '../lib/dates';
import { count, shortDate } from '../lib/format';
import { cellAt, drawGrid, gridLayout, LANDSCAPE_MIN_WIDTH, type GridContent } from '../lib/grid';
import { cellDates, WEEKS_PER_YEAR } from '../lib/life';
import { PALETTES } from '../lib/palette';
import { useStore } from '../lib/store';
import { useTheme } from '../lib/theme';
import { useLife } from '../lib/useLife';

const FIRST_FILL_MS = 1800;
const UPDATE_MS = 500;

export function LifeGrid() {
  const { life, today, ready } = useStore();
  const { weeks, marks } = useLife();
  const theme = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const filled = useRef(0);
  const played = useRef(false);
  const [hover, setHover] = useState<number | null>(null);

  const { lived, total, beyond } = weeks;
  const content: Omit<GridContent, 'filled'> = {
    retireAge: life.retire,
    show: life.show,
    marks,
    now: beyond ? null : lived,
    hover,
  };

  // Resizes, font loading and animation frames all redraw through this ref,
  // so they always see the latest entries.
  const paint = useRef(() => {});
  paint.current = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !ready) return;
    const { width, height } = canvas.getBoundingClientRect();
    if (width === 0) return;
    const ratio = Math.min(3, Math.max(1, window.devicePixelRatio));
    const w = Math.round(width * ratio);
    const h = Math.round(height * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.clearRect(0, 0, width, height);
    drawGrid(
      ctx,
      gridLayout(width, life.lifespan, width >= LANDSCAPE_MIN_WIDTH),
      { ...content, filled: filled.current },
      PALETTES[theme],
    );
  };

  useEffect(() => paint.current());

  useEffect(() => {
    const redraw = () => paint.current();
    const observer = new ResizeObserver(redraw);
    observer.observe(canvasRef.current!);
    void document.fonts.load('600 12px "Archivo Variable"').then(redraw);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!ready) return;
    const from = filled.current;
    const duration = played.current ? UPDATE_MS : FIRST_FILL_MS;
    played.current = true;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Hidden tabs get no animation frames, so go straight to the result.
    if (still || document.hidden) {
      filled.current = lived;
      paint.current();
      return;
    }
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, Math.max(0, (now - start) / duration));
      const eased = 1 - (1 - t) ** 3;
      filled.current = t === 1 ? lived : Math.round(from + (lived - from) * eased);
      paint.current();
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [ready, lived]);

  const locate = useCallback(
    (e: PointerEvent<HTMLCanvasElement>) => {
      const box = e.currentTarget.getBoundingClientRect();
      const layout = gridLayout(box.width, life.lifespan, box.width >= LANDSCAPE_MIN_WIDTH);
      setHover(cellAt(layout, e.clientX - box.left, e.clientY - box.top));
    },
    [life.lifespan],
  );

  return (
    <figure className="min-w-0">
      <div className="grid-frame">
        <canvas
          ref={canvasRef}
          className="grid-canvas"
          style={{ '--years': life.lifespan } as CSSProperties}
          role="img"
          aria-label={`${life.lifespan} years of 52 weeks each. ${count(lived)} of ${count(total)} weeks are filled in.`}
          onPointerMove={locate}
          onPointerDown={locate}
          onPointerLeave={(e) => e.pointerType === 'mouse' && setHover(null)}
        />
      </div>
      <figcaption className="mt-3 min-h-[3.2em] text-base text-muted sm:min-h-0">
        {hover === null || hover >= total ? (
          <>One dot is one week. Large dots are weeks you’ve lived. Tap or point at a dot for its dates.</>
        ) : (
          readout(hover)
        )}
      </figcaption>
    </figure>
  );

  function readout(index: number) {
    const { start, end } = cellDates(life.birth, index);
    const mark = marks.find((m) => m.index === index);
    const when = index === lived ? 'this week' : compareDates(start, today) > 0 ? 'still ahead' : 'lived';
    return (
      <>
        <strong className="font-display font-semibold text-ink">
          Age {Math.floor(index / WEEKS_PER_YEAR)}, week {(index % WEEKS_PER_YEAR) + 1}
        </strong>{' '}
        ({shortDate(start, start.y !== end.y)} to {shortDate(end)}), {when}
        {mark && `. ${mark.label}`}
      </>
    );
  }
}
