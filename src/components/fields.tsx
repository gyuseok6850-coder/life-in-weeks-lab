import { useEffect, useState, type ReactNode } from 'react';
import { count } from '../lib/format';

export interface Option<T extends string | number> {
  value: T;
  label: string;
}

/** A dropdown that reads as a word in the sentence around it. */
export function WordSelect<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}) {
  // A shared link can hold a value between the listed steps. Show it rather than hide it.
  const known = options.some((o) => o.value === value);
  return (
    <select
      className="word-input"
      aria-label={label}
      value={value}
      onChange={(e) => {
        const next = options.find((o) => String(o.value) === e.target.value);
        if (next) onChange(next.value);
      }}
    >
      {!known && <option value={value}>{value}</option>}
      {options.map((o) => (
        <option key={o.value} value={o.value}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

/** A number typed into a sentence. Out-of-range entries snap to the nearest limit on leaving the field. */
export function WordNumber({
  label,
  value,
  min,
  max,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
}) {
  const [draft, setDraft] = useState(String(value));
  useEffect(() => setDraft(String(value)), [value]);
  return (
    <input
      className="word-input text-center"
      style={{ width: `${Math.max(2, String(max).length) + 1.2}ch` }}
      type="text"
      inputMode="numeric"
      autoComplete="off"
      aria-label={`${label}, ${min} to ${max}`}
      value={draft}
      onFocus={(e) => e.target.select()}
      onChange={(e) => {
        const text = e.target.value.replace(/\D/g, '').slice(0, 3);
        setDraft(text);
        const n = Number(text);
        if (text !== '' && n >= min && n <= max) onChange(n);
      }}
      onBlur={() => {
        const n = draft === '' ? value : Math.min(max, Math.max(min, Number(draft)));
        setDraft(String(n));
        if (n !== value) onChange(n);
      }}
    />
  );
}

/** A short row of choices where seeing every option helps. */
export function Choice<T extends string | number>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: readonly Option<T>[];
  onChange: (value: T) => void;
}) {
  return (
    <span role="group" aria-label={label} className="inline-flex align-middle font-display text-[0.9em] font-semibold">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          aria-pressed={o.value === value}
          onClick={() => onChange(o.value)}
          className={`-ml-[1.5px] h-10 min-w-11 border-[1.5px] border-ink px-2.5 leading-none first:ml-0 first:rounded-l-[3px] last:rounded-r-[3px] ${
            o.value === value ? 'bg-ink text-paper' : 'hover:bg-sheet'
          }`}
        >
          {o.label}
        </button>
      ))}
    </span>
  );
}

export function Sentence({ children }: { children: ReactNode }) {
  return <p className="text-lg leading-[2.9rem]">{children}</p>;
}

export const range = (from: number, to: number, step = 1): number[] =>
  Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

export const numberOptions = (values: readonly number[], format: (n: number) => string = count): Option<number>[] =>
  values.map((value) => ({ value, label: format(value) }));
