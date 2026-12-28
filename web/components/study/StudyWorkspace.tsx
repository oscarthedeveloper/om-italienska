'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';
import Link from 'next/link';
import {useGrammarMode} from '@/lib/grammar-mode';
import ReaderBridge from './ReaderBridge';
import styles from './StudyWorkspace.module.css';

type Option = {href: string; title: string; titleLattsam?: string; id: string; rigorosOnly: boolean; category: string};

export default function StudyWorkspace({children, current, currentTitle, currentId, initialCompanion, options}: {
  children: ReactNode; current: string; currentTitle: string; currentId: string;
  initialCompanion: string; options: Option[];
}) {
  const [mode] = useGrammarMode();
  const [split, setSplit] = useState(false);
  const [mobilePane, setMobilePane] = useState<'primary' | 'companion'>('primary');
  const [selection, setSelection] = useState(initialCompanion);
  const [loadedHref, setLoadedHref] = useState('');
  const frameRef = useRef<HTMLIFrameElement>(null);
  const available = options.filter(d => d.href !== current && (mode === 'rigoros' || !d.rigorosOnly));
  const chosen = available.find(d => d.href === selection) ?? available.find(d => d.href === initialCompanion) ?? available[0];
  const primaryTitle = mode === 'lattsam' ? options.find(d => d.href === current)?.titleLattsam ?? currentTitle : currentTitle;
  const categories = [...new Set(available.map(d => d.category))];

  useEffect(() => {
    // A cached document can finish loading before React attaches the load handler.
    if (location.protocol === 'file:') return;
    const frameDocument = frameRef.current?.contentDocument;
    if (chosen && frameDocument?.readyState === 'complete' && frameDocument.location.hash === '#/las'+chosen.href) setLoadedHref(chosen.href);
  }, [chosen?.href, split]);

  return (
    <div className={`${styles.workspace} ${split ? styles.split : styles.single}`}>
      <ReaderBridge />
      <div className={styles.toolbar}>
        <span className={styles.workspaceName}><span aria-hidden="true">◫</span> Läsrummet</span>
        <div className={styles.viewToggle} aria-label="Antal läsytor">
          <button type="button" aria-pressed={!split} onClick={() => {setSplit(false); setMobilePane('primary');}}>En sida</button>
          <button type="button" aria-pressed={split} onClick={() => setSplit(true)}>Två sidor</button>
        </div>
        {split && <span className={styles.hint}>Två genomgångar. Var sin rullning.</span>}
      </div>

      {split && (
        <div className={styles.mobileTabs} aria-label="Välj läsyta">
          <button type="button" aria-pressed={mobilePane === 'primary'} onClick={() => setMobilePane('primary')}>01 · Genomgång</button>
          <button type="button" aria-pressed={mobilePane === 'companion'} onClick={() => setMobilePane('companion')}>02 · Jämför</button>
        </div>
      )}

      <div className={styles.panes}>
        <section className={`${styles.pane} ${mobilePane === 'companion' && split ? styles.mobileHidden : ''}`} aria-label="Huvudgenomgång">
          <div className={styles.paneBar}><span className={styles.docDot} />
            <span className={styles.paneTitle}>{primaryTitle}</span><span className={styles.docId}>{currentId}</span>
          </div>
          <div className={styles.reading} tabIndex={0} role="region" aria-label="Rulla huvudgenomgången">{children}</div>
        </section>

        {split && chosen && (
          <section className={`${styles.pane} ${styles.companion} ${mobilePane === 'primary' ? styles.mobileHidden : ''}`} aria-label="Jämförande genomgång">
            <div className={styles.paneBar}>
              <span className={`${styles.docDot} ${styles.companionDot}`} />
              <select aria-label="Välj genomgång att jämföra med" value={chosen.href} onChange={event => setSelection(event.target.value)}>
                {categories.map(category => <optgroup key={category} label={category}>
                  {available.filter(d => d.category === category).map(d => <option key={d.href} value={d.href}>
                    {d.id} · {mode === 'lattsam' ? d.titleLattsam ?? d.title : d.title}
                  </option>)}
                </optgroup>)}
              </select>
              <Link href={chosen.href} className={styles.openPage} title="Öppna som huvudgenomgång" aria-label="Öppna jämförelsen som huvudgenomgång">↗</Link>
            </div>
            <div className={styles.frameContainer}>
              {loadedHref !== chosen.href && <span role="status" className={styles.loading}>Öppnar genomgången…</span>}
              <iframe ref={frameRef} key={chosen.href} src={`las.html#/las${chosen.href}`} title={`Jämför: ${chosen.title}`}
                className={styles.frame} loading="lazy" onLoad={() => setLoadedHref(chosen.href)} />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
