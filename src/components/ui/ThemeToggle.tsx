'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

type Theme = 'dark' | 'light';

const STORAGE_KEY = 'portfolio-theme';

const themeColors = {
  dark: {
    background: '#0a0c0d',
    surface: '#111516',
    surfaceHover: '#191f20',
    foreground: '#f2f1eb',
    muted: '#929795',
    accent: '#c4f06b',
    onAccent: '#17200d',
    border: '#242a28',
  },
  light: {
    background: '#f5f6f1',
    surface: '#ffffff',
    surfaceHover: '#edf1e8',
    foreground: '#20251f',
    muted: '#687168',
    accent: '#6b942d',
    onAccent: '#ffffff',
    border: '#dce2d8',
  },
} as const;

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  const colors = themeColors[theme];

  root.dataset.theme = theme;
  root.style.colorScheme = theme;
  root.style.setProperty('--background', colors.background);
  root.style.setProperty('--surface', colors.surface);
  root.style.setProperty('--surface-hover', colors.surfaceHover);
  root.style.setProperty('--foreground', colors.foreground);
  root.style.setProperty('--muted', colors.muted);
  root.style.setProperty('--accent', colors.accent);
  root.style.setProperty('--on-accent', colors.onAccent);
  root.style.setProperty('--border', colors.border);
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = window.localStorage.getItem(STORAGE_KEY);
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme);
      applyTheme(savedTheme);
    }
  }, []);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    applyTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  const nextThemeLabel = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={theme === 'light'}
      aria-label={nextThemeLabel}
      title={nextThemeLabel}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-muted transition-all hover:border-accent hover:text-accent 2xl:h-8 2xl:w-full 2xl:group-hover/nav:justify-start 2xl:group-hover/nav:gap-3 2xl:group-hover/nav:px-3"
    >
      {theme === 'dark' ? <Moon size={17} className="shrink-0" /> : <Sun size={17} className="shrink-0" />}
      <span className="hidden whitespace-nowrap text-sm font-medium 2xl:group-hover/nav:inline">
        {theme === 'dark' ? 'Light mode' : 'Dark mode'}
      </span>
    </button>
  );
}
