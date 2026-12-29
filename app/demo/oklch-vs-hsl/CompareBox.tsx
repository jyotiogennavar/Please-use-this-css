"use client";

import { useLayoutEffect, useMemo, useState, type CSSProperties } from "react";
import {
  rampGradientInHsl,
  rampGradientInOklch,
  type SharedBaseColor,
} from "./palette";
import styles from "./page.module.css";

type CompareBoxProps = {
  base: SharedBaseColor;
};

export function CompareBox({ base }: CompareBoxProps) {
  const [split, setSplit] = useState(50);
  const [hslGradient, setHslGradient] = useState(() => rampGradientInHsl(base));
  const oklchGradient = useMemo(() => rampGradientInOklch(base), [base]);

  useLayoutEffect(() => {
    setHslGradient(rampGradientInHsl(base));
  }, [base]);

  const oklchClip = `inset(0 0 0 ${split.toFixed(2)}%)`;

  return (
    <div className={styles.compareBox}>
      <div
        className={`${styles.compareLayer} ${styles.compareHsl}`}
        style={{ background: hslGradient }}
        aria-hidden="true"
      />
      <div
        className={`${styles.compareLayer} ${styles.compareOklch}`}
        style={
          {
            background: oklchGradient,
            clipPath: oklchClip,
            WebkitClipPath: oklchClip,
          } as CSSProperties
        }
        aria-hidden="true"
      />

      <span className={`${styles.compareBadge} ${styles.compareBadgeHsl}`}>
        HSL
      </span>
      <span className={`${styles.compareBadge} ${styles.compareBadgeOklch}`}>
        OKLCH
      </span>

      <div
        className={styles.compareDivider}
        style={{ left: `${split}%` }}
        aria-hidden="true"
      >
        <span className={styles.compareHandle}>
          <svg
            className={styles.compareIcon}
            width="14"
            height="14"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              d="M6 3.5 3.5 8 6 12.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 3.5 12.5 8 10 12.5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>

      <input
        type="range"
        className={styles.compareRange}
        min={4}
        max={96}
        step={0.1}
        value={split}
        aria-label="Reveal OKLCH vs HSL"
        onChange={(event) => {
          setSplit(Number(event.target.value));
        }}
      />
    </div>
  );
}