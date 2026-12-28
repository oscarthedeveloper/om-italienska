'use client';

import {useTheme} from './useTheme';

/** Also listens for theme changes in the independent companion document. */
export default function ThemeSync() {
  useTheme();
  return null;
}
