'use client';

import { useEffect, useState } from 'react';
import { NAV, THEME_STORAGE_KEY } from '@/lib/content';

export function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.dataset.theme === 'dark');
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? 'dark' : 'light');
    } catch {
      // Theme still works for this page when storage is blocked.
    }
    setDark(next);
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={NAV.themeLabel}
      aria-pressed={dark}
      title={dark ? NAV.themeTitle.dark : NAV.themeTitle.light}
      onClick={toggle}
    >
      <svg
        className="icon-sun"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <circle cx="10" cy="10" r="3.4" />
        <path d="M10 4.3V2.3M10 15.7v2M4.3 10H2.3M15.7 10h2M5.97 5.97 4.55 4.55M14.03 5.97 15.45 4.55M5.97 14.03 4.55 15.45M14.03 14.03 15.45 15.45" />
      </svg>
      <svg
        className="icon-moon"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16.856 11.844A7 7 0 0 1 8.156 3.144a7 7 0 1 0 8.7 8.7Z" />
      </svg>
    </button>
  );
}
