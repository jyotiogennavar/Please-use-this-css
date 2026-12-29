import styles from "./page.module.css";

const QUOTE =
  "“For a moment, nothing happened. Then, after a second or so, nothing continued to happen.”";

export function Demo() {
  return (
    <div className={styles.demo}>
      <div className={styles.compare}>
        <figure className={styles.figure}>
          <figcaption>
            <code>hanging-punctuation: none</code>
          </figcaption>
          <div className={styles.stage}>
            <blockquote className={styles.quoteNone}>{QUOTE}</blockquote>
          </div>
          <p className={styles.caption}>
            The opening quote pushes the first line inward.
          </p>
        </figure>

        <figure className={styles.figure}>
          <figcaption>
            <code>hanging-punctuation: first</code>
          </figcaption>
          <div className={styles.stage}>
            <blockquote className={styles.quoteHang}>{QUOTE}</blockquote>
          </div>
          <p className={styles.caption}>
            Body text aligns flush; the quote sits in the margin.
          </p>
        </figure>
      </div>
    </div>
  );
}