"use client";

import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { BlendCanvas } from "./BlendCanvas";
import { blendModes } from "./states";
import styles from "./page.module.css";

const STEP_COUNT = blendModes.length;

export function Demo() {
  const [index, setIndex] = useState(0);
  const [blendBackdrop, setBlendBackdrop] = useState(true);
  const [copied, setCopied] = useState(false);
  const mode = blendModes[index]!;
  const snippet = `mix-blend-mode: ${mode};`;

  const goPrev = useCallback(() => {
    setIndex((current) => (current - 1 + STEP_COUNT) % STEP_COUNT);
  }, []);

  const goNext = useCallback(() => {
    setIndex((current) => (current + 1) % STEP_COUNT);
  }, []);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        goNext();
      }
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goPrev();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [goNext, goPrev]);

  useEffect(() => {
    if (!copied) {
      return;
    }
    const timer = window.setTimeout(() => {
      setCopied(false);
    }, 1600);
    return () => {
      window.clearTimeout(timer);
    };
  }, [copied]);

  const barStyle = {
    "--mode-index": String(index),
    "--mode-count": String(STEP_COUNT),
  } as CSSProperties;

  async function copySnippet() {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className={styles.demo}>
      <div className={styles.metaRow}>
        <div className={styles.swatches} aria-label="Source colours">
          <span className={styles.swatch}>
            <span className={`${styles.swatchDot} ${styles.swatchRed}`} />
            <span className={styles.swatchLabel}>Red</span>
          </span>
          <span className={styles.swatch}>
            <span className={`${styles.swatchDot} ${styles.swatchBlue}`} />
            <span className={styles.swatchLabel}>Blue</span>
          </span>
          <span className={styles.swatch}>
            <span className={`${styles.swatchDot} ${styles.swatchYellow}`} />
            <span className={styles.swatchLabel}>Yellow</span>
          </span>
        </div>

        <label className={styles.backdropToggle}>
          <input
            type="checkbox"
            className={styles.backdropInput}
            checked={blendBackdrop}
            onChange={(event) => {
              setBlendBackdrop(event.target.checked);
            }}
          />
          <span className={styles.backdropTrack} aria-hidden="true">
            <span className={styles.backdropThumb} />
          </span>
          <span className={styles.backdropText}>Blend with backdrop</span>
        </label>
      </div>

      <div className={styles.visual}>
        <BlendCanvas mode={mode} blendBackdrop={blendBackdrop} />
      </div>

      <div className={styles.modeBar} style={barStyle} role="tablist" aria-label="Blend mode">
        <span className={styles.modeBarThumb} aria-hidden="true" />
        {blendModes.map((value, modeIndex) => {
          const active = modeIndex === index;

          return (
            <button
              key={value}
              type="button"
              role="tab"
              aria-selected={active}
              className={styles.modeTab}
              onClick={() => {
                setIndex(modeIndex);
              }}
            >
              {value}
            </button>
          );
        })}
      </div>

      <div className={styles.codeRow}>
        <code className={styles.modeLabel}>{snippet}</code>
        <button
          type="button"
          className={styles.copyButton}
          onClick={copySnippet}
          aria-label={copied ? "Copied" : "Copy CSS"}
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}