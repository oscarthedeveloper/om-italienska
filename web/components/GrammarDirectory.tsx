'use client';

import Link from 'next/link';
import { useGrammarMode } from '@/lib/grammar-mode';
import type { Category, DocMeta, RegistryLesson } from '@/lib/types';
import styles from '@/app/grammatik/page.module.css';

export default function GrammarDirectory({
  docs,
  registry,
  categories,
}: {
  docs: DocMeta[];
  registry: RegistryLesson[];
  categories: Category[];
}) {
  const [mode, setMode] = useGrammarMode();
  const byId = new Map(docs.map(d => [d.id, d]));

  const coreCategories = categories.filter(c => c.id !== 'E' && c.id !== 'X');
  const merCategory = categories.find(c => c.id === 'E');

  function getCategoryDocs(catId: string): DocMeta[] {
    return registry
      .filter(l => l.id.startsWith(catId))
      .flatMap(l => {
        const d = byId.get(l.id);
        if (!d) return [];
        if (mode === 'lattsam' && d.rigoros) return [];
        return [d];
      });
  }

  // Advanced X-series grouping
  const advancedDocs = registry
    .filter(l => l.id.startsWith('X'))
    .flatMap(l => {
      const d = byId.get(l.id);
      if (!d) return [];
      if (mode === 'lattsam') return [];
      return [d];
    });

  const advancedGroups = new Map<string, DocMeta[]>();
  for (const d of advancedDocs) {
    const key = (d.categoryPath && d.categoryPath.length > 1 ? d.categoryPath.slice(1).join(' / ') : '') || d.category || 'Fördjupning';
    advancedGroups.set(key, [...(advancedGroups.get(key) || []), d]);
  }

  function renderRows(items: DocMeta[]) {
    return (
      <ol className={styles.lessons}>
        {items.map(d => (
          <li key={d.id}>
            <Link href={d.href}>
              <span className={styles.lessonName}>
                {mode === 'lattsam' ? d.titleLattsam ?? d.title : d.title}
                {d.rigoros && <span className={styles.itemBadge}>Fördjupning</span>}
              </span>
              <span className={styles.dots} aria-hidden="true" />
              <span className={styles.level}>{d.suggestedLevels?.join('–')}</span>
              <span className={styles.folio}>{d.id}</span>
            </Link>
          </li>
        ))}
      </ol>
    );
  }

  const coreCount = coreCategories.reduce((sum, c) => sum + getCategoryDocs(c.id).length, 0);
  const merDocs = getCategoryDocs('E');

  return (
    <>
      <div className={styles.volume} id="alla">
        <span>DEL I</span>
        <h2>Grunder, system & referens</h2>
        <span>
          {coreCount} genomgångar ·{' '}
          {mode === 'lattsam' ? 'Lättsamt läge' : 'Rigoröst läge'}
        </span>
      </div>

      {coreCategories.map((c, i) => {
        const items = getCategoryDocs(c.id);
        if (items.length === 0) return null;
        return (
          <section key={c.id} id={`kat-${c.id}`} className={styles.chapter}>
            <header>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <h3>{c.title}</h3>
            </header>
            {renderRows(items)}
          </section>
        );
      })}

      <div className={styles.volume} id="fordjupning">
        <span>DEL II</span>
        <h2>{merCategory?.title || 'Mer grammatik och fördjupning'}</h2>
        <span>{merDocs.length} genomgångar</span>
      </div>

      {mode === 'lattsam' && (
        <div className={styles.modeNotice}>
          <span>
            Du läser i lättsamt läge. Byt till rigoröst läge för fler italienska exempel med svensk översättning.
          </span>
          <button
            type="button"
            onClick={() => setMode('rigoros')}
            className={styles.switchLink}
          >
            Visa samtliga {docs.length} genomgångar (slå på Rigoröst läge) →
          </button>
        </div>
      )}

      <section id="kat-E" className={styles.chapter}>
        <header>
          <span>{String(coreCategories.length + 1).padStart(2, '0')}</span>
          <h3>Valfrågor, konstruktioner & referens</h3>
        </header>
        {renderRows(merDocs)}
      </section>

      {mode === 'rigoros' && advancedDocs.length > 0 && (
        <>
          <div className={styles.volume} id="avancerad-fordjupning">
            <span>DEL III</span>
            <h2>Fördjupning & lingvistisk analys (Rigorös)</h2>
            <span>{advancedDocs.length} monografier</span>
          </div>

          {[...advancedGroups].map(([title, items], i) => (
            <section
              className={styles.chapter}
              key={title}
              id={`kat-X-${i + 1}`}
            >
              <header>
                <span>{String(coreCategories.length + 2 + i).padStart(2, '0')}</span>
                <h3>{title}</h3>
              </header>
              {renderRows(items.sort((a, b) => a.sidebar_position - b.sidebar_position))}
            </section>
          ))}
        </>
      )}
    </>
  );
}
