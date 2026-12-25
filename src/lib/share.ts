import { compareDates, type CalendarDate, type Hemisphere } from './dates';

export const LAYERS = ['childhood', 'school', 'work', 'milestones'] as const;
export type Layer = (typeof LAYERS)[number];

export const WHO = ['mom', 'dad', 'parents', 'grandparent', 'friend'] as const;
export type Who = (typeof WHO)[number];

export const LIFESPANS = [80, 85, 90] as const;
export const MAX_MILESTONES = 3;
export const EARLIEST_YEAR = 1900;

/** Preset names travel in share links. Anything the visitor types does not. */
export const MILESTONE_PRESETS: Record<string, string> = {
  grad: 'Graduation',
  job: 'New job',
  wed: 'Wedding',
  move: 'Big move',
  kid: 'First child',
  home: 'First home',
  x: 'Milestone',
};

export interface Milestone {
  label: string;
  y: number;
  m: number;
}

export interface LifeState {
  birth: CalendarDate;
  lifespan: number;
  /** Hours a night. */
  sleep: number;
  /** Hours a week. */
  work: number;
  retire: number;
  /** Minutes each workday, both ways. */
  commute: number;
  /** Hours a day. */
  chores: number;
  weeksOff: number;
  hemisphere: Hemisphere;
  show: Layer[];
  milestones: Milestone[];
}

export interface PersonState {
  who: Who;
  age: number;
  lifespan: number;
  visits: number;
  meals: number;
  /** Null means "as long as I've been alive". */
  known: number | null;
  together: number;
}

export const DEFAULT_STATE: LifeState = {
  birth: { y: 1995, m: 3, d: 14 },
  lifespan: 80,
  sleep: 8,
  work: 40,
  retire: 65,
  commute: 60,
  chores: 2,
  weeksOff: 4,
  hemisphere: 'north',
  show: ['childhood', 'school', 'work', 'milestones'],
  milestones: [],
};

export const DEFAULT_PERSON: PersonState = {
  who: 'mom',
  age: 62,
  lifespan: 85,
  visits: 10,
  meals: 2,
  known: null,
  together: 18,
};

export interface SharedParams extends Partial<LifeState> {
  person?: PersonState;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** A life link holds birth month and year only: no day, no names, no typed text. */
export function encodeLife(state: LifeState): URLSearchParams {
  const q = new URLSearchParams();
  q.set('b', `${state.birth.y}-${pad(state.birth.m)}`);
  q.set('to', String(state.lifespan));
  q.set('s', String(state.sleep));
  q.set('w', String(state.work));
  q.set('r', String(state.retire));
  if (state.commute !== DEFAULT_STATE.commute) q.set('c', String(state.commute));
  if (state.chores !== DEFAULT_STATE.chores) q.set('h', String(state.chores));
  if (state.weeksOff !== DEFAULT_STATE.weeksOff) q.set('o', String(state.weeksOff));
  if (state.hemisphere === 'south') q.set('hs', 's');
  if (state.show.length < LAYERS.length) {
    q.set('hl', LAYERS.filter((l) => state.show.includes(l)).map((l) => l[0]).join('') || '0');
  }
  if (state.milestones.length > 0) {
    q.set(
      'm',
      state.milestones
        .map(({ label, y, m }) => {
          const preset = Object.entries(MILESTONE_PRESETS).find(([, name]) => name === label)?.[0] ?? 'x';
          return `${preset}.${y}-${pad(m)}`;
        })
        .join('~'),
    );
  }
  return q;
}

export function encodePeople(person: PersonState & { known: number }): URLSearchParams {
  return new URLSearchParams({
    p: person.who,
    pa: String(person.age),
    pt: String(person.lifespan),
    pv: String(person.visits),
    pm: String(person.meals),
    pk: String(person.known),
    ph: String(person.together),
  });
}

function parseMonth(text: string | undefined): { y: number; m: number } | undefined {
  const match = /^(\d{4})-(\d{2})$/.exec(text ?? '');
  if (!match) return undefined;
  const y = Number(match[1]);
  const m = Number(match[2]);
  return y >= EARLIEST_YEAR && m >= 1 && m <= 12 ? { y, m } : undefined;
}

const KEYS = ['b', 'to', 's', 'w', 'r', 'c', 'h', 'o', 'hs', 'hl', 'm', 'p'];

/** Reads a shared link. Values that are missing or make no sense are left out. */
export function readParams(q: URLSearchParams, today: CalendarDate): SharedParams | null {
  if (!KEYS.some((k) => q.has(k))) return null;
  const out: SharedParams = {};

  const num = (key: string, min: number, max: number): number | undefined => {
    const raw = q.get(key) ?? '';
    if (!/^\d+(\.\d+)?$/.test(raw)) return undefined;
    const value = Number(raw);
    return value >= min && value <= max ? value : undefined;
  };
  const int = (key: string, min: number, max: number) => {
    const value = num(key, min, max);
    return Number.isInteger(value) ? value : undefined;
  };

  const born = parseMonth(q.get('b') ?? undefined);
  if (born) {
    // The link has no day, so stand in the middle of the month.
    const middle = { ...born, d: 15 };
    const sameMonth = born.y === today.y && born.m === today.m;
    const birth = sameMonth && compareDates(middle, today) > 0 ? today : middle;
    if (compareDates(birth, today) <= 0) out.birth = birth;
  }

  const lifespan = int('to', 80, 90);
  if (LIFESPANS.some((l) => l === lifespan)) out.lifespan = lifespan;

  const numbers = {
    sleep: num('s', 3, 12),
    work: int('w', 0, 80),
    retire: int('r', 40, 80),
    commute: int('c', 0, 240),
    chores: num('h', 0, 8),
    weeksOff: int('o', 0, 26),
  };
  for (const [key, value] of Object.entries(numbers)) {
    if (value !== undefined) out[key as keyof typeof numbers] = value;
  }

  if (q.get('hs') === 's') out.hemisphere = 'south';

  const layers = q.get('hl');
  if (layers && /^(0|[cswm]{1,4})$/.test(layers)) {
    out.show = LAYERS.filter((l) => layers.includes(l[0]!));
  }

  const milestones = (q.get('m') ?? '').split('~').flatMap((part): Milestone[] => {
    const [preset = '', when] = part.split('.');
    const label = Object.hasOwn(MILESTONE_PRESETS, preset) ? MILESTONE_PRESETS[preset] : undefined;
    const month = parseMonth(when);
    return label && month ? [{ label, ...month }] : [];
  });
  if (milestones.length > 0) out.milestones = milestones.slice(0, MAX_MILESTONES);

  const who = WHO.find((w) => w === q.get('p'));
  if (who) {
    out.person = {
      who,
      age: int('pa', 0, 110) ?? DEFAULT_PERSON.age,
      lifespan: int('pt', 60, 110) ?? DEFAULT_PERSON.lifespan,
      visits: int('pv', 0, 365) ?? DEFAULT_PERSON.visits,
      meals: int('pm', 0, 50) ?? DEFAULT_PERSON.meals,
      known: int('pk', 0, 110) ?? DEFAULT_PERSON.known,
      together: int('ph', 0, 110) ?? DEFAULT_PERSON.together,
    };
  }
  return out;
}
