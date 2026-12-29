"use client";

import { useCallback, useMemo, useState, type CSSProperties } from "react";
import { openings } from "../../demo/initial-letter/openings";
import defaultConfigJson from "./default-config.json";
import { pickIndex } from "./prng";
import {
  MODE_DEFAULTS,
  type InitialLetterConfig,
  type InitialLetterMode,
} from "./types";
import styles from "./page.module.css";

const defaultConfig = defaultConfigJson as InitialLetterConfig;

function clampSink(size: number, sink: number) {
  const maxSink = Math.max(1, Math.floor(size));
  return Math.min(Math.max(1, sink), maxSink);
}

function newSeed() {
  return Math.floor(Math.random() * 1_000_000);
}

export function InitialLetterLab() {
  const [config, setConfig] = useState<InitialLetterConfig>(defaultConfig);
  const [saved, setSaved] = useState<InitialLetterConfig[]>([]);
  const [status, setStatus] = useState("");

  const text = useMemo(() => {
    const index = pickIndex(config.seed, openings.length);
    return openings[index];
  }, [config.seed]);

  const capStyle = useMemo(() => {
    const sink = clampSink(config.size, config.sink);
    return {
      "--il-size": String(config.size),
      "--il-sink": String(sink),
      "--cap-weight": String(config.weight),
      "--cap-color": `oklch(${config.accentLightness} ${config.accentChroma} ${config.accentHue})`,
    } as CSSProperties;
  }, [config]);

  const regenerate = useCallback(() => {
    setConfig((current) => ({ ...current, seed: newSeed() }));
    setStatus("New seed — new opening line.");
  }, []);

  const setMode = (mode: InitialLetterMode) => {
    const next = MODE_DEFAULTS[mode];
    setConfig((current) => ({
      ...current,
      mode,
      size: next.size,
      sink: clampSink(next.size, next.sink),
    }));
  };

  const update = <K extends keyof InitialLetterConfig>(
    key: K,
    value: InitialLetterConfig[K],
  ) => {
    setConfig((current) => {
      const next = { ...current, [key]: value };
      if (key === "size") {
        next.sink = clampSink(Number(value), next.sink);
      }
      return next;
    });
  };

  const saveConfig = async () => {
    const json = JSON.stringify(config, null, 2);
    let copied = false;
    try {
      await navigator.clipboard.writeText(json);
      copied = true;
    } catch {
      /* clipboard blocked */
    }
    try {
      const response = await fetch("/api/lab/initial-letter/config", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: json,
      });
      if (!response.ok) {
        throw new Error("save failed");
      }
      const body = (await response.json()) as { path: string };
      setStatus(
        copied
          ? `Saved to ${body.path} (clipboard too).`
          : `Saved to ${body.path}.`,
      );
    } catch {
      setStatus(
        copied
          ? "Copied config JSON to clipboard."
          : "Could not save or copy config.",
      );
    }
    setSaved((list) => [config, ...list].slice(0, 6));
  };

  const maxSink = Math.max(1, Math.floor(config.size));

  return (
    <div className={styles.root}>
      <div
        className={styles.canvasWrap}
        onClick={regenerate}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            regenerate();
          }
        }}
        role="button"
        tabIndex={0}
        aria-label="Click for a new random seed and opening line"
      >
        <div className={styles.canvas}>
          <p className={styles.prose} style={capStyle}>
            {text}
          </p>
        </div>
        <p className={styles.meta}>
          seed {config.seed} · click canvas to vary
        </p>
      </div>

      <aside className={styles.panel} aria-label="Controls">
        <h1 className={styles.panelTitle}>initial-letter lab</h1>

        <div className={styles.modes} role="group" aria-label="Tradition">
          {(["dropped", "raised", "modest"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              className={styles.modeButton}
              aria-pressed={config.mode === mode}
              onClick={() => setMode(mode)}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Size (lines)</p>
          <div className={styles.row}>
            <input
              className={styles.slider}
              type="range"
              min={1.25}
              max={4}
              step={0.25}
              value={config.size}
              onChange={(e) => update("size", Number(e.target.value))}
            />
            <span className={styles.value}>{config.size.toFixed(2)}</span>
          </div>
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Sink</p>
          <div className={styles.row}>
            <input
              className={styles.slider}
              type="range"
              min={1}
              max={maxSink}
              step={1}
              value={clampSink(config.size, config.sink)}
              onChange={(e) => update("sink", Number(e.target.value))}
            />
            <span className={styles.value}>{clampSink(config.size, config.sink)}</span>
          </div>
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Cap weight</p>
          <div className={styles.row}>
            <input
              className={styles.slider}
              type="range"
              min={500}
              max={700}
              step={10}
              value={config.weight}
              onChange={(e) => update("weight", Number(e.target.value))}
            />
            <span className={styles.value}>{config.weight}</span>
          </div>
        </div>

        <div className={styles.field}>
          <p className={styles.label}>Accent hue</p>
          <div className={styles.row}>
            <input
              className={styles.slider}
              type="range"
              min={200}
              max={320}
              step={1}
              value={config.accentHue}
              onChange={(e) => update("accentHue", Number(e.target.value))}
            />
            <span className={styles.value}>{config.accentHue}°</span>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={`${styles.button} ${styles.buttonPrimary}`}
            onClick={saveConfig}
          >
            Save config
          </button>
          <p className={styles.status}>{status}</p>
        </div>

        {saved.length > 0 && (
          <ul className={styles.savedList} aria-label="Recently saved">
            {saved.map((entry) => (
              <li key={`${entry.seed}-${entry.sink}-${entry.size}`}>
                <button
                  type="button"
                  className={styles.button}
                  onClick={() => setConfig(entry)}
                >
                  {entry.mode} · {entry.size}/{entry.sink} · seed {entry.seed}
                </button>
              </li>
            ))}
          </ul>
        )}
      </aside>
    </div>
  );
}
