'use client';

import {useSyncExternalStore} from 'react';

type Theme = 'light' | 'dark';
const STORAGE_KEY = 'omitalienska_theme';
const THEME_EVENT = 'omitalienska:theme';

function applyTheme(theme: Theme) {
  if (document.documentElement.dataset.theme !== theme) {
    document.documentElement.dataset.theme = theme;
  }
}

function subscribe(onChange: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
    onChange();
  };
  window.addEventListener(THEME_EVENT, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(THEME_EVENT, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

const getServerSnapshot = (): Theme => 'light';

export function setTheme(theme: Theme) {
  applyTheme(theme);
  try { localStorage.setItem(STORAGE_KEY, theme); localStorage.setItem('omitalienska:dark', JSON.stringify(theme==='dark')); } catch { /* The current page still switches when storage is disabled. */ }
  window.dispatchEvent(new Event(THEME_EVENT));
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return [theme, setTheme] as const;
}
