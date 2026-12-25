import { useEffect, useRef, useState, type ReactNode } from 'react';
import { countSeasons } from '../lib/dates';
import { count } from '../lib/format';
import { PALETTES } from '../lib/palette';
import { downloadCanvas, drawPoster, loadPosterFonts, POSTER_HEIGHT, POSTER_WIDTH } from '../lib/poster';
import { encodeLife } from '../lib/share';
import { useStore } from '../lib/store';
import { useTheme } from '../lib/theme';
import { useLife } from '../lib/useLife';

/** Copies a link to this page. If the clipboard is blocked, shows the link to copy by hand. */
export function CopyLinkButton({ params, solid = false }: { params: () => URLSearchParams; solid?: boolean }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const [url, setUrl] = useState('');

  useEffect(() => {
    if (status !== 'copied') return;
    const timer = setTimeout(() => setStatus('idle'), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    const link = `${location.origin}${location.pathname}?${params()}`;
    setUrl(link);
    try {
      await navigator.clipboard.writeText(link);
      setStatus('copied');
    } catch {
      setStatus('manual');
    }
  };

  return (
    <>
      <button type="button" className={`btn min-w-36 ${solid ? 'btn-solid' : ''}`} onClick={copy}>
        {/* aria-live, not role="status": a status role would hide the text from the button's name. */}
        <span aria-live="polite">{status === 'copied' ? 'Link copied' : 'Copy share link'}</span>
      </button>
      {status === 'manual' && (
        <label className="block w-full text-base">
          Your browser blocked copying. Select the link and copy it:
          <input
            readOnly
            className="mt-1 block w-full rounded-[3px] border border-line bg-sheet px-3 py-2"
            value={url}
            onFocus={(e) => e.target.select()}
          />
        </label>
      )}
    </>
  );
}

export function PosterMaker() {
  const { life, today, ready } = useStore();
  const { weeks, marks, end } = useLife();
  const theme = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<'idle' | 'saving' | 'failed'>('idle');

  const render = useRef(() => {});
  render.current = () => {
    if (!canvasRef.current) return;
    drawPoster(
      canvasRef.current,
      {
        years: life.lifespan,
        grid: {
          retireAge: life.retire,
          show: life.show,
          marks,
          now: weeks.beyond ? null : weeks.lived,
          filled: weeks.lived,
        },
        figures: [
          { value: count(weeks.lived), label: 'weeks lived' },
          { value: count(weeks.left), label: 'weeks left' },
          { value: count(countSeasons(today, end, 'summer', life.hemisphere)), label: 'summers left' },
        ],
      },
      PALETTES[theme],
    );
  };

  // Typing in a milestone name should not redraw the full poster on every key.
  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => void loadPosterFonts().then(() => render.current()), 150);
    return () => clearTimeout(timer);
  }, [ready, life, today, theme]);

  const download = async () => {
    setStatus('saving');
    try {
      await loadPosterFonts();
      render.current();
      setStatus((await downloadCanvas(canvasRef.current!, 'weekmark-life-in-weeks.png')) ? 'idle' : 'failed');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="grid items-center gap-8 md:grid-cols-[minmax(0,26rem)_1fr] md:gap-16">
      <canvas
        ref={canvasRef}
        width={POSTER_WIDTH}
        height={POSTER_HEIGHT}
        role="img"
        aria-label="Preview of your poster"
        className="h-auto w-full rounded-[2px] border border-line"
      />
      <div>
        <h2 className="headline text-4xl sm:text-5xl">Put it on a wall, or a feed</h2>
        <p className="mt-5 max-w-[46ch]">
          The poster matches your grid, colors and light or dark theme. It leaves out your birth date, but it does print your
          milestone names.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <button type="button" className="btn btn-solid" onClick={download} disabled={status === 'saving'}>
            Download poster (PNG)
          </button>
          <CopyLinkButton params={() => encodeLife(life)} />
        </div>
        {status === 'failed' && (
          <p role="alert" className="mt-3 text-clay-text">
            The poster couldn’t be saved. Your browser may be low on memory. Close a few tabs and try again.
          </p>
        )}
        <p className="mt-5 max-w-[46ch] text-base text-muted">
          The link holds your birth month and year, never the day. Milestone names you typed yourself are left out.
        </p>
      </div>
    </div>
  );
}

export function SharedNotice({ kind }: { kind: 'life' | 'person' }): ReactNode {
  const { shared } = useStore();
  if (shared !== kind) return null;
  return (
    <p role="status" className="mb-8 rounded-[3px] bg-sheet px-4 py-3 text-base">
      {kind === 'life'
        ? 'This grid came from a shared link. Links only carry a birth month, so counts can be about two weeks off. Change any underlined word to make it yours.'
        : 'These numbers came from a shared link. Change any underlined word to make them yours.'}
    </p>
  );
}
