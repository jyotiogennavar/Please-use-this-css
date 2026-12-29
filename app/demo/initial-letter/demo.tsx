import styles from "./page.module.css";

const ARTICLE_COPY =
  "Long before the city woke, the library was already alive. Sunlight crept across wooden shelves, dust danced in the quiet air, and somewhere between two forgotten pages, a new story waited to be discovered. The building seemed to turn its own pages in the silence, waiting for the first reader of the morning.";

export function Demo() {
  return (
    <div className={styles.demo}>
      <p className={styles.support}>
        This browser does not support <code>initial-letter</code>. Try Safari or
        another WebKit-based browser for the live drop cap.
      </p>

      <figure className={styles.heroFigure}>
        <div className={styles.heroStage}>
          <p className={`${styles.prose} ${styles.proseModern}`}>
            {ARTICLE_COPY}
          </p>
        </div>
      </figure>
    </div>
  );
}