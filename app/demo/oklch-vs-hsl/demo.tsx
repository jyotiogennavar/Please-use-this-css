"use client";

import { useId, useState } from "react";
import { CompareBox } from "./CompareBox";
import { DEFAULT_BASE } from "./palette";
import styles from "./page.module.css";

export function Demo() {
  const hueId = useId();
  const [hue, setHue] = useState(DEFAULT_BASE.hue);

  const base = { ...DEFAULT_BASE, hue };

  return (
    <div className={styles.demo}>
      <CompareBox base={base} />

      <div className={styles.controls}>
        <div className={styles.control}>
          <label className={styles.legend} htmlFor={hueId}>
            Base hue
          </label>
          <div className={styles.sliderRow}>
            <input
              id={hueId}
              className={`${styles.slider} ${styles.hueSlider}`}
              type="range"
              min={0}
              max={360}
              step={1}
              value={hue}
              onChange={(event) => {
                setHue(Number(event.target.value));
              }}
            />
            <output className={`${styles.value} ${styles.hueValue}`} htmlFor={hueId}>
              {Math.round(hue)}°
            </output>
          </div>
        </div>
      </div>
    </div>
  );
}