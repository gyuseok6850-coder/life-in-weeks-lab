import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { isValidDate, localToday, type CalendarDate } from './dates';
import { DEFAULT_PERSON, DEFAULT_STATE, readParams, type LifeState, type PersonState } from './share';

/** Entries last until the tab closes, so they carry over between pages but not between visits. */
const SESSION_KEY = 'weekmark';

interface Store {
  today: CalendarDate;
  life: LifeState;
  person: PersonState;
  /** Which kind of shared link is on screen, until the visitor edits something. */
  shared: 'life' | 'person' | null;
  /** False during prerendering and the first paint, which show the default example. */
  ready: boolean;
  setLife: (patch: Partial<LifeState>) => void;
  setPerson: (patch: Partial<PersonState>) => void;
}

const StoreContext = createContext<Store | null>(null);

function readSession(): { life: LifeState; person: PersonState } | null {
  try {
    const saved = JSON.parse(sessionStorage.getItem(SESSION_KEY) ?? 'null');
    if (!saved?.life || !saved.person || !isValidDate(saved.life.birth)) return null;
    return { life: { ...DEFAULT_STATE, ...saved.life }, person: { ...DEFAULT_PERSON, ...saved.person } };
  } catch {
    return null;
  }
}

export function StoreProvider({ initialToday, children }: { initialToday: CalendarDate; children: ReactNode }) {
  const [today, setToday] = useState(initialToday);
  const [life, setLifeState] = useState(DEFAULT_STATE);
  const [person, setPersonState] = useState(DEFAULT_PERSON);
  const [shared, setShared] = useState<Store['shared']>(null);
  const [ready, setReady] = useState(false);
  const [edited, setEdited] = useState(false);

  useEffect(() => {
    const now = localToday();
    const saved = readSession();
    const link = readParams(new URLSearchParams(location.search), now);
    setToday(now);
    if (saved) {
      setLifeState(saved.life);
      setPersonState(saved.person);
    }
    if (link) {
      const { person: linkedPerson, ...linkedLife } = link;
      if (linkedLife.birth) {
        setLifeState({ ...DEFAULT_STATE, ...linkedLife });
        setShared('life');
      }
      if (linkedPerson) {
        setPersonState(linkedPerson);
        setShared('person');
      }
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!edited) return;
    try {
      sessionStorage.setItem(SESSION_KEY, JSON.stringify({ life, person }));
    } catch {
      // Storage can be blocked. The page still works, it just forgets between pages.
    }
  }, [edited, life, person]);

  const markEdited = useCallback(() => {
    setEdited(true);
    setShared(null);
    // The address no longer describes what is on screen.
    if (location.search) history.replaceState(null, '', location.pathname);
  }, []);

  const setLife = useCallback(
    (patch: Partial<LifeState>) => {
      setLifeState((s) => ({ ...s, ...patch }));
      markEdited();
    },
    [markEdited],
  );
  const setPerson = useCallback(
    (patch: Partial<PersonState>) => {
      setPersonState((s) => ({ ...s, ...patch }));
      markEdited();
    },
    [markEdited],
  );

  const value = useMemo(
    () => ({ today, life, person, shared, ready, setLife, setPerson }),
    [today, life, person, shared, ready, setLife, setPerson],
  );
  return <StoreContext value={value}>{children}</StoreContext>;
}

export function useStore(): Store {
  const store = useContext(StoreContext);
  if (!store) throw new Error('useStore needs a StoreProvider above it');
  return store;
}
