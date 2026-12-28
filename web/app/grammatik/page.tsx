import type { Metadata } from 'next';
import Link from 'next/link';
import { getAllDocs, getRegistryCategories, getRegistryLessons } from '@/lib/content';
import GrammarDirectory from '@/components/GrammarDirectory';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Grammatikan — fullständig innehållsförteckning',
  description:
    'Innehållsförteckning till Om Italienskas grammatika: Genomgångar, ordnade efter ämne från uttal och formlära till konjunktiv, syntax och fördjupning.',
  alternates: { canonical: '/grammatik' },
};

import {comparisons,questions} from '@/lib/content';
export default function GrammarPage() {
  const docs = [...getAllDocs('docs'), ...getAllDocs('mer')];
  const registry = getRegistryLessons();
  const categories = getRegistryCategories();

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <p>
          OM ITALIENSKA
          <br />
          INNEHÅLL / REGISTER
        </p>
        <div>
          <h1>Grammatikan.</h1>
          <p>
            Från första ljudet till språkets finaste nyanser.
            <br />
            {docs.length} genomgångar, ordnade efter ämnesområde och kod.
          </p>
        </div>
        <span className={styles.edition}>
          I — II
          <br />
          SV / IT
        </span>
      </header>

      <nav className={styles.jump} aria-label="Hoppa till ämnesområde">
        {categories
          .filter(c => c.id !== 'E' && c.id !== 'X')
          .map(c => (
            <Link href={`#kat-${c.id}`} key={c.id}>
              {c.title}
            </Link>
          ))}
        <Link href="#fordjupning">Mer grammatik ↓</Link>
        <Link href="#jamfor">Jämförelser ↓</Link>
      </nav>

      <GrammarDirectory docs={docs} registry={registry} categories={categories} />

      <div className={styles.volume} id="jamfor">
        <span>DEL III</span>
        <h2>Jämförelser & språkliga frågor</h2>
        <span>{comparisons.length + questions.length} uppslag</span>
      </div>

      <section className={styles.chapter} aria-labelledby="jamfor-rubrik">
        <header>
          <span>12</span>
          <h3 id="jamfor-rubrik">När två former liknar varandra</h3>
        </header>
        <div className={styles.comparisonGrid}>
          {comparisons.map((item, i) => (
            <Link className={styles.card} href={item.href} key={item.href}>
              <span className="eyebrow">
                JÄMFÖRELSE {String(i + 1).padStart(2, '0')} · {item.id}
              </span>
              <h4>{item.label}</h4>
              <p>{item.description}</p>
              <span>Öppna uppslaget ↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.chapter} aria-labelledby="fragor-rubrik">
        <header>
          <span>13</span>
          <h3 id="fragor-rubrik">Antecknat i marginalen</h3>
        </header>
        <ol className={styles.lessons}>
          {questions.map((item, idx) => (
            <li key={item.href}>
              <Link href={item.href}>
                <span className={styles.lessonName}>{item.label}</span>
                <span className={styles.dots} aria-hidden="true" />
                <span className={styles.level}>FRÅGA</span>
                <span className={styles.folio}>B0{idx + 1}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <footer className={styles.foot}>
        <span>OM ITALIENSKA / GRAMMATIKAN</span>
        <Link href="/larstig">
          Vill du läsa i rekommenderad ordning? Följ lärstigen →
        </Link>
      </footer>
    </main>
  );
}
