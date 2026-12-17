export const THEME_STORAGE_KEY = 'pref-theme';
export const DARK_VARIANT_KEY = 'pref-dark-variant';

export type SiteTheme = 'dark' | 'light' | 'slate';

export const THEMES: { id: SiteTheme; label: string }[] = [
  { id: 'dark', label: 'Warm dark' },
  { id: 'slate', label: 'Slate lab' },
  { id: 'light', label: 'Paper light' },
];

export function isDarkTheme(theme: SiteTheme): boolean {
  return theme === 'dark' || theme === 'slate';
}

export function themeColor(theme: SiteTheme): string {
  if (theme === 'light') return '#f7f4ef';
  if (theme === 'slate') return '#0c0e12';
  return '#0a0908';
}