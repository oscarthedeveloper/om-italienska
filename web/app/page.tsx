import Link from 'next/link';
import LandscapeHero from '@/components/LandscapeHero';
import type {Metadata} from 'next';
import {getAllDocs, getRegistryCategories} from '@/lib/content';
import {siteConfig} from '@/site.config';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'Om Italienska — italiensk grammatik på svenska',
  description:
    'Italiensk grammatik förklarad på svenska. Upptäck reglerna, öva verb och lär dig nya ord — gratis och utan konto.',
  alternates: {canonical: '/'},
};

const ENTRIES = [
  {
    n: '01',
    title: 'Grammatikan',
    subtitle: 'Läs. Slå upp. Förstå.',
    text: 'Från språkets första byggstenar till dess finaste förgreningar.',
    href: '/grammatik',
  },
  {
    n: '02',
    title: 'Lärstigen',
    subtitle: 'En väg genom språket.',
    text: 'Sammanhängande steg, från de första ljuden till egna meningar.',
    href: '/larstig',
  },
  {
    n: '03',
    title: 'Verkstaden',
    subtitle: 'Pröva det du vet.',
    text: 'Böj verb, pussla pronomen och bygg meningar. Gör förståelsen till färdighet.',
    href: '/ovningar',
  },
  {
    n: '04',
    title: 'Språkfrågor',
    subtitle: 'Stanna vid en fråga.',
    text: 'Språkliga iakttagelser, svenska fällor och italienska egenheter.',
    href: '/blog',
  },
];

const PLATE_TOKENS = [
  {
    coord: 'x:01 · tidsadverbial',
    word: 'Domani',
    gloss: 'Imorgon',
    tone: 'neutral',
  },
  {
    coord: 'x:02 · dativ + ackusativ',
    word: 'te lo',
    gloss: 'det för dig (framför böjt verb)',
    tone: 'pink',
  },
  {
    coord: 'x:03 · modalverb',
    word: 'voglio',
    gloss: 'vill jag (1:a pers. sg.)',
    tone: 'blue',
  },
  {
    coord: 'x:04 · infinitiv',
    word: 'spiegare.',
    gloss: 'förklara',
    tone: 'yellow',
  },
];

export default function Home() {
  const count = getAllDocs('docs').length + getAllDocs('mer').length;
  const categories = getRegistryCategories();

  return (
    <main className={styles.page}>
      <LandscapeHero />
      <section className={styles.portal} aria-labelledby="portal-title">
        <div className={styles.frontispiece}>
          <div className={styles.intro}>
            <h1 id="portal-title">
              Allt<br />
              <em>om italienska</em>
            </h1>
          </div>
          <div className={styles.introCopy}>
            <p>
              Italienskans mönster, tidsformer och meningsbyggnad utritade på rak
              svenska — fritt och utan konto.
            </p>
            <div className={styles.heroActions}>
              <Link href="/grammatik">Utforska grammatiken <span aria-hidden="true">↗</span></Link>
              <Link href="/larstig">Öppna lärstigen <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
        <div className={styles.plateWrap}>
          <figure
            className={styles.plate}
            aria-label="Syntaktisk koordinatplansch över italiensk meningsbyggnad">
            <div className={styles.plateBar}>
              <span>PLANSCH 2/3 · SATSKÄRNANS GEOMETRI</span>
              <span>SV — IT</span>
            </div>
            <div className={styles.plateGrid}>
              {PLATE_TOKENS.map(token => (
                <div
                  key={token.coord}
                  className={`${styles.tokenRow} ${styles[`tone_${token.tone}`] || ""}`}>
                  <span className={styles.tokenCoord}>{token.coord}</span>
                  <strong lang="it">{token.word}</strong>
                  <small>{token.gloss}</small>
                </div>
              ))}
            </div>
            <figcaption>Fig. I / Språkets geometri</figcaption>
          </figure>
        </div>

        <nav
          className={styles.destinations}
          aria-label="Fyra ingångar till Om Italienska">
          {ENTRIES.map(e => (
            <Link key={e.n} href={e.href} className={styles.destination}>
              <div className={styles.entryTop}>
                <span>{e.n} /</span>
                <h2>{e.title}</h2>
                <span aria-hidden="true">↗</span>
              </div>
              <div>
                <p className={styles.subtitle}>{e.subtitle}</p>
                <p>{e.text}</p>
              </div>
            </Link>
          ))}
        </nav>
      </section>

      <section className={styles.register} aria-labelledby="register-title">
        <div className={styles.registerIntro}>
          <p className={styles.label}>I / Språkets delar</p>
          <h2 id="register-title">
            En grammatika
            <br />
            att återvända till.
          </h2>
          <p>{count} genomgångar. Från grunder till fördjupning.</p>
          <Link href="/grammatik">Till hela innehållsförteckningen →</Link>
        </div>

        <div className={styles.subjects}>
          {categories.map((c, i) => (
            <Link href={c.id === 'X' ? '/grammatik#avancerad-fordjupning' : `/grammatik#kat-${c.id}`} key={c.id}>
              <span>{String(i + 1).padStart(2, '0')}</span>
              <span>{c.title}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>

      <section
        className={styles.workshop}
        id="verkstaden"
        aria-labelledby="workshop-title">
        <div className={styles.workshopTitle}>
          <div>
            <p className={styles.label}>II / Verkstaden</p>
            <h2 id="workshop-title">Kunskap i arbete.</h2>
          </div>
          <Link href="/repetition">Dagens repetition ↗</Link>
        </div>

        <div className={styles.tools}>
          {siteConfig.tools.map((t, i) => (
            <Link key={t.id} href={t.href}>
              <span>
                0{i + 1} / {t.tag}
              </span>
              <h3>
                <span className={styles.toolName}>
                  {t.id === 'konstruktionsdrillen' ? 'Konstruktions\u00addrillen' : t.title}
                </span>
                <span className={styles.toolArrow} aria-hidden="true">↗</span>
              </h3>
              <p>{t.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
