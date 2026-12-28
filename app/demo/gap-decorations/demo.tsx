import styles from "./page.module.css";

function SkeletonCard({ bordered }: { bordered: boolean }) {
  return (
    <article
      className={bordered ? `${styles.card} ${styles.cardBordered}` : styles.card}
      aria-label="Blog post placeholder"
    >
      <span className={styles.skeletonMedia} aria-hidden="true" />
      <span className={styles.skeletonLine} aria-hidden="true" />
      <span className={`${styles.skeletonLine} ${styles.skeletonLineShort}`} aria-hidden="true" />
    </article>
  );
}

function BlogRow({ bordered }: { bordered: boolean }) {
  return [0, 1, 2].map((index) => (
    <SkeletonCard key={index} bordered={bordered} />
  ));
}

export function Demo() {
  return (
    <div className={styles.demo}>
      <p className={styles.support}>
        This browser does not support gap decorations. The right panel keeps the
        gaps without rules.
      </p>

      <div className={styles.compare}>
        <figure className={styles.figure}>
          <figcaption>
            <code>border</code> on items
          </figcaption>
          <div className={styles.stage}>
            <BlogRow bordered />
          </div>
          <p className={styles.caption}>
            Every card draws a full box. Where cards meet, borders double up in
            the gap.
          </p>
        </figure>

        <figure className={styles.figure}>
          <figcaption>
            <code>row-rule</code> + <code>column-rule</code>
          </figcaption>
          <div className={`${styles.stage} ${styles.stageRules}`}>
            <BlogRow bordered={false} />
          </div>
          <p className={styles.caption}>
            One line sits in each gap. Cards stay open with no border of their
            own.
          </p>
        </figure>
      </div>
    </div>
  );
}