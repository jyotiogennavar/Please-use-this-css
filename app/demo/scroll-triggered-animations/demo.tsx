import styles from "./page.module.css";

const cards = [
  "Harbor schedule",
  "Wind along the bluff",
  "Night market lineup",
  "Tide chart for Saturday",
  "Ferry wait times",
];

export function Demo() {
  return (
    <div className={styles.demo}>
      <p className={styles.support}>
        This browser does not support scroll-triggered animations (
        <code>timeline-trigger</code> / <code>animation-trigger</code>). Cards
        stay visible without motion.
      </p>

      <p className={styles.hint}>
        Scroll the panel. Reveal runs on a clock—scroll only decides when each
        card plays. Markers show the viewport edges; the rail tracks scroll
        position.
      </p>

      <figure className={styles.figure}>
        <figcaption className={styles.figcaption}>
          <code>timeline-trigger</code> + <code>view() entry 100% exit 0%</code>
        </figcaption>

        <div className={styles.stageShell}>
          <div className={styles.scrollportChrome} aria-hidden="true">
            <span className={styles.scrollportLabel}>View range</span>
            <span className={styles.scrollportEdgeTop} />
            <span className={styles.scrollportEdgeBottom} />
          </div>
          <div className={styles.stage} tabIndex={0}>
            <div className={styles.stageLayout}>
              <div className={styles.timelineRail} aria-hidden="true">
                <span className={styles.timelineCaption}>Scroll</span>
                <div className={styles.timelineTrack}>
                  <span className={styles.timelineThumb} />
                </div>
                <span className={styles.timelineCaptionMuted}>drives play</span>
              </div>

              <div className={styles.scrollColumn}>
                <p className={styles.leadIn}>
                  Cards below start muted until they cross the lower edge.
                </p>
                {cards.map((title) => (
                  <div key={title} className={styles.cardScope}>
                    <article className={styles.cardTriggered}>
                      <h2 className={styles.cardTitle}>{title}</h2>
                    </article>
                  </div>
                ))}
                <p className={styles.leadOut}>End of the list.</p>
              </div>
            </div>
          </div>
        </div>

        <p className={styles.caption}>
          Animation plays forward once a card has fully entered the viewport;
          it reverses as the card begins to leave.
        </p>
      </figure>
    </div>
  );
}