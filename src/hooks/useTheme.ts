import { useCallback, useEffect, useState } from 'react';

export type ThemeName = 'glossy-emerald-cream' | 'cream-emerald-light';

const STORAGE_KEY = 'sindhumathi-theme';

function getInitialTheme(): ThemeName {
  if (typeof window === 'undefined') return 'glossy-emerald-cream';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'cream-emerald-light' || stored === 'glossy-emerald-cream') {
    return stored;
  }
  return 'glossy-emerald-cream';
}

/**
 * Switches cleanly between Glossy Emerald Dark (`glossy-emerald-cream`)
 * and Warm Editorial Cream Light (`cream-emerald-light`).
 */
export function useTheme() {
  const [theme, setTheme] = useState<ThemeName>(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem(STORAGE_KEY, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) =>
      prev === 'glossy-emerald-cream'
        ? 'cream-emerald-light'
        : 'glossy-emerald-cream'
    );
  }, []);

  return {
    theme,
    isDark: theme === 'glossy-emerald-cream',
    setTheme,
    toggleTheme,
  };
}
