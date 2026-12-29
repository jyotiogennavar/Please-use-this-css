"use client";

import { useId, useState } from "react";
import styles from "./page.module.css";

const features = [
  "Unlimited projects",
  "Shared component library",
  "Version history — 90 days",
  "Priority email support",
];

function PricingCard({
  expanded,
  panelId,
}: {
  expanded: boolean;
  panelId: string;
}) {
  return (
    <article
      className={styles.card}
      data-expanded={expanded ? "true" : "false"}
      aria-labelledby={`${panelId}-title`}
    >
      <header className={styles.cardHeader}>
        <h2 className={styles.planName} id={`${panelId}-title`}>
          Pro
        </h2>
        <p className={styles.price}>
          <span className={styles.priceAmount}>$29</span>
          <span className={styles.priceTerm}>/month</span>
        </p>
      </header>
      <p className={styles.cardLead}>For teams shipping UI every week.</p>
      <button type="button" className={styles.cta} tabIndex={-1}>
        Get started
      </button>
      <div
        id={panelId}
        className={styles.cardMore}
        aria-hidden={!expanded}
      >
        <p className={styles.moreLabel}>Everything in Pro</p>
        <ul className={styles.featureList}>
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
        <p className={styles.billingNote}>Billed annually. Cancel anytime.</p>
      </div>
    </article>
  );
}

export function Demo() {
  const [expanded, setExpanded] = useState(false);
  const baseId = useId();
  const defaultPanelId = `${baseId}-default`;
  const allowPanelId = `${baseId}-allow`;

  return (
    <div className={styles.demo}>
      <p className={styles.support}>
        This browser does not support{" "}
        <code>interpolate-size: allow-keywords</code>. Both cards still expand,
        but height may not animate smoothly on the right.
      </p>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={expanded}
          aria-controls={`${defaultPanelId} ${allowPanelId}`}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? "Hide" : "Show"} plan features
        </button>
        <p className={styles.instruction}>
          Watch how each card opens: one snaps, one eases.
        </p>
      </div>

      <div className={styles.compare}>
        <figure className={styles.figure}>
          <figcaption>Default interpolation</figcaption>
          <div className={styles.stageReserve}>
            <div className={styles.scopeDefault}>
              <PricingCard expanded={expanded} panelId={defaultPanelId} />
            </div>
          </div>
        </figure>

        <figure className={styles.figure}>
          <figcaption>
            <code>interpolate-size: allow-keywords</code>
          </figcaption>
          <div className={styles.stageReserve}>
            <div className={styles.scopeAllow}>
              <PricingCard expanded={expanded} panelId={allowPanelId} />
            </div>
          </div>
        </figure>
      </div>
    </div>
  );
}