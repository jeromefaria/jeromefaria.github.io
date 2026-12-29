import { readStorage, writeStorage } from '@/utils/storage';

export type ThemeChoice = 'light' | 'dark' | 'system';

const STORAGE_KEY = 'theme';
const CHOICES: ThemeChoice[] = ['light', 'dark', 'system'];
const DARK_QUERY = '(prefers-color-scheme: dark)';
const THEME_COLOR = { light: '#ffffff', dark: '#0a0a0a' } as const;

let choice: ThemeChoice = 'dark';
let mediaQuery: MediaQueryList | null = null;

const prefersDark = (): boolean => window.matchMedia(DARK_QUERY).matches;

const resolved = (): 'light' | 'dark' => {
  if (choice === 'system') return prefersDark() ? 'dark' : 'light';
  return choice;
};

const applyToDocument = (): void => {
  const root = document.documentElement;
  const theme = resolved();

  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
  } else {
    root.removeAttribute('data-theme');
  }

  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[theme]);
};

const isThemeChoice = (value: string | null): value is ThemeChoice =>
  value !== null && (CHOICES as readonly string[]).includes(value);

const readStored = (): ThemeChoice => {
  const stored = readStorage(STORAGE_KEY);
  return isThemeChoice(stored) ? stored : 'dark';
};

const persist = (value: ThemeChoice): void => {
  writeStorage(STORAGE_KEY, value);
};

const onSystemChange = (): void => {
  if (choice === 'system') applyToDocument();
};

const watchSystem = (): void => {
  if (mediaQuery) return;

  mediaQuery = window.matchMedia(DARK_QUERY);
  mediaQuery.addEventListener('change', onSystemChange);
};

const setChoice = (value: ThemeChoice): void => {
  choice = value;
  persist(value);
  applyToDocument();
};

export const initTheme = (): void => {
  choice = readStored();
  applyToDocument();
  watchSystem();
};

export const toggleTheme = (): void => {
  setChoice(resolved() === 'dark' ? 'light' : 'dark');
};

export const matchSystemTheme = (): void => {
  setChoice('system');
};

export const refreshTheme = (): void => {
  applyToDocument();
};
