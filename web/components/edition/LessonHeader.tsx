import Link from 'next/link';
import type { Doc } from '@/lib/types';
import styles from './LessonHeader.module.css';

export default function LessonHeader({ doc }: { doc: Doc }) {
  const isRigorosOnly = Boolean(doc.rigoros && !doc.contentLattsam);
  const showPlate = ['Y01', 'R03', 'V03'].includes(doc.id);

  return (
    <header className={`${styles.header} ${isRigorosOnly ? styles.dossier : ''}`}>
      <nav className={styles.running} aria-label="Brödsmulor">
        <Link href="/grammatik">Grammatikan</Link>
        <span>{doc.categoryPath.length ? doc.categoryPath.join(' / ') : 'Mer grammatik'}</span>
        <span>{doc.id}</span>
      </nav>

      <div className={styles.heading}>
        <div className={styles.title}>
          {doc.contentLattsam ? (
            <>
              <p className={`${styles.label} lattsam-only`}>Genomgång / Italiensk grammatik</p>
              <p className={`${styles.label} rigoros-only`}>
                {doc.rigoros ? 'Fördjupning / Analys' : 'Genomgång / Italiensk grammatik'}
              </p>
            </>
          ) : (
            <p className={styles.label}>
              {doc.rigoros ? 'Fördjupning / Analys' : 'Genomgång / Italiensk grammatik'}
            </p>
          )}
          {doc.titleLattsam && doc.titleLattsam !== doc.title ? (
            <>
              <h1 className="lattsam-only">{doc.titleLattsam}</h1>
              <h1 className="rigoros-only">{doc.title}</h1>
            </>
          ) : (
            <h1>{doc.title}</h1>
          )}
        </div>

        <div className={styles.abstract}>
          {doc.descriptionLattsam ? (
            <>
              <p className="lattsam-only">{doc.descriptionLattsam}</p>
              <p className="rigoros-only">{doc.description}</p>
            </>
          ) : (
            <p>{doc.description}</p>
          )}
          <dl>
            <div>
              <dt>Genomgång</dt>
              <dd>{doc.id}</dd>
            </div>
            {doc.suggestedLevels?.length ? (
              <div>
                <dt>Orienterande nivå</dt>
                <dd>{doc.suggestedLevels.join(' / ')}</dd>
              </div>
            ) : null}
          </dl>
        </div>
      </div>

    </header>
  );
}
