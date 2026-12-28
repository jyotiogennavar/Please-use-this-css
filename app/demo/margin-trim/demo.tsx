import styles from "./page.module.css";

const blocks = [
  "Keep space between these blocks.",
  "The container can own the outer gap.",
  "Trim the margins that touch its edges.",
];

function itemClass(index: number, total: number) {
  const names = [styles.item];
  if (index === 0) {
    names.push(styles.itemStart);
  }
  if (index === total - 1) {
    names.push(styles.itemEnd);
  }
  return names.join(" ");
}

function Blocks() {
  return blocks.map((text, index) => (
    <p key={text} className={itemClass(index, blocks.length)}>
      {text}
    </p>
  ));
}

export function Demo() {
  return (
    <div className={styles.demo}>
      <p className={styles.support}>
        This browser does not support <code>margin-trim</code>. Both panels keep
        the default spacing.
      </p>

      <p className={styles.legend}>
        <span className={styles.legendItem}>
          <span
            className={styles.legendSwatchMargin}
            aria-hidden="true"
          />
          Margin
        </span>
        <span className={styles.legendItem}>
          <span
            className={styles.legendSwatchPadding}
            aria-hidden="true"
          />
          Padding
        </span>
      </p>

      <div className={styles.compare}>
        <figure className={styles.figure}>
          <figcaption>
            <code>margin-trim: none</code>
          </figcaption>
          <div className={styles.stage}>
            <Blocks />
          </div>
          <p className={styles.caption}>
            Start and end margins sit inside the padding.
          </p>
        </figure>

        <figure className={styles.figure}>
          <figcaption>
            <code>margin-trim: block</code>
          </figcaption>
          <div className={`${styles.stage} ${styles.stageTrim}`}>
            <Blocks />
          </div>
          <p className={styles.caption}>
            The first and last edges meet the padding.
          </p>
        </figure>
      </div>
    </div>
  );
}