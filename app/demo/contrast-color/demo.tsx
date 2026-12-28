"use client";

import { useId, useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./page.module.css";

const DEFAULT_HUE = 55;
const DEFAULT_LIGHTNESS = 0.38;
const DEFAULT_CHROMA = 0.08;

const presets = [
  { name: "Ink", lightness: 0.28, chroma: 0.04, hue: 55 },
  { name: "Clay", lightness: 0.52, chroma: 0.1, hue: 45 },
  { name: "Wheat", lightness: 0.9, chroma: 0.04, hue: 85 },
  { name: "Navy", lightness: 0.32, chroma: 0.08, hue: 260 },
  { name: "Gold", lightness: 0.86, chroma: 0.14, hue: 90 },
  { name: "Royal", lightness: 0.55, chroma: 0.16, hue: 255 },
];

function swatchValue(lightness: number, chroma: number, hue: number) {
  return `oklch(${lightness.toFixed(2)} ${chroma.toFixed(3)} ${Math.round(hue)})`;
}

function chosenLabel(color: string) {
  if (color === "rgb(255, 255, 255)" || color === "white") {
    return "white";
  }
  if (color === "rgb(0, 0, 0)" || color === "black") {
    return "black";
  }
  return color;
}

export function Demo() {
  const hueId = useId();
  const lightnessId = useId();
  const autoRef = useRef<HTMLDivElement>(null);
  const [hue, setHue] = useState(DEFAULT_HUE);
  const [lightness, setLightness] = useState(DEFAULT_LIGHTNESS);
  const [chroma, setChroma] = useState(DEFAULT_CHROMA);
  const [chosen, setChosen] = useState("white");
  const swatch = swatchValue(lightness, chroma, hue);

  useLayoutEffect(() => {
    const node = autoRef.current;
    if (!node) {
      return;
    }
    setChosen(chosenLabel(getComputedStyle(node).color));
  }, [swatch]);

  const swatchStyle = {
    "--swatch": swatch,
    "--swatch-hue": String(Math.round(hue)),
    "--swatch-chroma": chroma.toFixed(3),
  } as CSSProperties;

  return (
    <div className={styles.demo} style={swatchStyle}>
      <p className={styles.support}>
        This browser does not support <code>contrast-color()</code>. The right
        panel keeps its fallback color.
      </p>

      <div className={styles.controls}>
        <div className={styles.control}>
          <label className={styles.legend} htmlFor={lightnessId}>
            Lightness
          </label>
          <div className={styles.sliderRow}>
            <input
              id={lightnessId}
              className={`${styles.slider} ${styles.lightnessSlider}`}
              type="range"
              min={0.12}
              max={0.96}
              step={0.01}
              value={lightness}
              onChange={(event) => {
                setLightness(Number(event.target.value));
              }}
            />
            <output className={styles.value} htmlFor={lightnessId}>
              {lightness.toFixed(2)}
            </output>
          </div>
        </div>

        <div className={styles.control}>
          <label className={styles.legend} htmlFor={hueId}>
            Hue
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

        <div className={styles.presets} role="group" aria-label="Preset colors">
          {presets.map((preset) => {
            const active =
              preset.lightness === lightness &&
              preset.chroma === chroma &&
              preset.hue === hue;

            return (
              <button
                key={preset.name}
                type="button"
                className={styles.preset}
                aria-pressed={active}
                style={
                  {
                    "--preset": swatchValue(
                      preset.lightness,
                      preset.chroma,
                      preset.hue,
                    ),
                  } as CSSProperties
                }
                onClick={() => {
                  setLightness(preset.lightness);
                  setChroma(preset.chroma);
                  setHue(preset.hue);
                }}
              >
                {preset.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className={styles.compare}>
        <figure className={styles.figure}>
          <figcaption>
            <code>color: white</code>
          </figcaption>
          <div className={`${styles.stage} ${styles.stageFixed}`}>
            <p className={styles.sample}>Aa</p>
            <p className={styles.copy}>Save changes</p>
          </div>
          <p className={styles.caption}>White text stays white.</p>
        </figure>

        <figure className={styles.figure}>
          <figcaption>
            <code>contrast-color()</code>
          </figcaption>
          <div
            ref={autoRef}
            className={`${styles.stage} ${styles.stageAuto}`}
          >
            <p className={styles.sample}>Aa</p>
            <p className={styles.copy}>Save changes</p>
          </div>
          <p className={styles.caption}>
            Picks {chosen} for this background.
          </p>
        </figure>
      </div>
    </div>
  );
}
