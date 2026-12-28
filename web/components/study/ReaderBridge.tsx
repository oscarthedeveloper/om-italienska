'use client';

import {useEffect} from 'react';
import {useGrammarMode} from '@/lib/grammar-mode';
import {LEARNING_PROGRESS_EVENT, readLearningProgress} from '@/lib/learning-progress';

export default function ReaderBridge({embedded = false}: {embedded?: boolean}) {
  const [mode] = useGrammarMode();
  useEffect(() => {
    document.documentElement.setAttribute('data-grammar-mode', mode);
  }, [mode]);
  useEffect(() => {
    // Both reading panes share progress, including quizzes in the companion pane.
    const sync = () => window.dispatchEvent(new CustomEvent(LEARNING_PROGRESS_EVENT, {detail: readLearningProgress()}));
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  useEffect(() => {
    if (!embedded) return;
    // Links from examples and interactive components open the full learning page.
    const openInMainPage = (event: MouseEvent) => {
      const link = event.target instanceof Element ? event.target.closest('a') : null;
      const href = link?.getAttribute('href');
      if (link && href?.startsWith('/') && !href.startsWith('//')) link.setAttribute('target', '_top');
    };
    document.addEventListener('click', openInMainPage, true);
    return () => document.removeEventListener('click', openInMainPage, true);
  }, [embedded]);
  return null;
}
