export interface Palette {
  paper: string;
  ink: string;
  muted: string;
  faint: string;
  sage: string;
  ochre: string;
  clay: string;
}

/** Canvas needs literal colors. Keep these in step with the tokens in index.css. */
export const PALETTES: Record<'light' | 'dark', Palette> = {
  light: {
    paper: '#F7F5F0',
    ink: '#1C1917',
    muted: '#6B645C',
    faint: '#C9C2B4',
    sage: '#6F8566',
    ochre: '#C2943F',
    clay: '#B0583A',
  },
  dark: {
    paper: '#1C1917',
    ink: '#EFEAE0',
    muted: '#A8A095',
    faint: '#57514A',
    sage: '#9BB08F',
    ochre: '#D6AE63',
    clay: '#D98866',
  },
};
