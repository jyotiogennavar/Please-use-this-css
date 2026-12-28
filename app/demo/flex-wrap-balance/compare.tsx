"use client";

import {
  SiAstro,
  SiNextdotjs,
  SiReact,
  SiSvelte,
  SiTailwindcss,
  SiVite,
  SiVuedotjs,
} from "@icons-pack/react-simple-icons";
import { useId, useLayoutEffect, useRef, useState } from "react";
import styles from "./page.module.css";

const MIN_WIDTH = 200;
const MAX_WIDTH = 680;
const DEFAULT_WIDTH = 620;
const WIDTH_STEP = 4;

const logos = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: "Vue", Icon: SiVuedotjs },
  { name: "Svelte", Icon: SiSvelte },
  { name: "Astro", Icon: SiAstro },
  { name: "Vite", Icon: SiVite },
  { name: "Tailwind CSS", Icon: SiTailwindcss },
];

function Logos() {
  return logos.map(({ name, Icon }) => (
    <span key={name} className={styles.tag}>
      <Icon
        className={styles.logo}
        size={18}
        color="currentColor"
        title=""
        aria-hidden
      />
      {name}
    </span>
  ));
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function pillRects(stage: HTMLElement) {
  return [...stage.children].map((child) => child.getBoundingClientRect());
}

function flipPills(stage: HTMLElement, first: DOMRect[]) {
  const items = Array.from(stage.children) as HTMLElement[];

  items.forEach((item, index) => {
    const last = item.getBoundingClientRect();
    const dx = first[index].left - last.left;
    const dy = first[index].top - last.top;

    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
      item.style.transition = "";
      item.style.transform = "";
      return;
    }

    item.style.transition = "none";
    item.style.transform = `translate(${dx}px, ${dy}px)`;
  });

  stage.getBoundingClientRect();

  items.forEach((item) => {
    if (!item.style.transform) {
      return;
    }
    item.style.transition = "transform 180ms cubic-bezier(0.19, 1, 0.22, 1)";
    item.style.transform = "translate(0px, 0px)";
  });
}

export function Compare() {
  const widthId = useId();
  const compareRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const balanceRef = useRef<HTMLDivElement>(null);
  const sliderShellRef = useRef<HTMLDivElement>(null);
  const widthRef = useRef(DEFAULT_WIDTH);
  const [minWidth, setMinWidth] = useState(MIN_WIDTH);
  const [maxWidth, setMaxWidth] = useState(MAX_WIDTH);
  const [width, setWidth] = useState(DEFAULT_WIDTH);
  const [isDragging, setIsDragging] = useState(false);

  const applyWidth = (value: number) => {
    const wrap = wrapRef.current;
    const balance = balanceRef.current;
    if (!wrap || !balance) {
      return;
    }

    const animate = !prefersReducedMotion();
    const wrapFirst = animate ? pillRects(wrap) : null;
    const balanceFirst = animate ? pillRects(balance) : null;
    const next = `${value}px`;
    wrap.style.width = `min(100%, ${next})`;
    balance.style.width = `min(100%, ${next})`;

    if (wrapFirst && balanceFirst) {
      flipPills(wrap, wrapFirst);
      flipPills(balance, balanceFirst);
      return;
    }

    for (const stage of [wrap, balance]) {
      for (const child of stage.children) {
        if (child instanceof HTMLElement) {
          child.style.transition = "";
          child.style.transform = "";
        }
      }
    }
  };

  useLayoutEffect(() => {
    const node = compareRef.current;
    const wrap = wrapRef.current;
    const balance = balanceRef.current;
    if (!node || !wrap || !balance) {
      return;
    }

    const updateBounds = () => {
      const figure = node.querySelector("figure");
      const columnWidth = Math.floor(
        figure?.getBoundingClientRect().width ?? MAX_WIDTH,
      );
      const nextMax = Math.min(MAX_WIDTH, columnWidth);
      const nextMin = Math.min(MIN_WIDTH, nextMax);
      setMinWidth(nextMin);
      setMaxWidth(nextMax);
      setWidth((current) => {
        const next = Math.min(Math.max(current, nextMin), nextMax);
        if (next !== current) {
          widthRef.current = next;
          applyWidth(next);
        }
        return next;
      });
    };

    applyWidth(widthRef.current);
    updateBounds();

    const boundsObserver = new ResizeObserver(() => {
      updateBounds();
    });
    boundsObserver.observe(node);

    return () => {
      boundsObserver.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    const shell = sliderShellRef.current;
    if (!shell) {
      return;
    }
    const progress =
      maxWidth === minWidth ? 0 : (width - minWidth) / (maxWidth - minWidth);
    shell.style.setProperty("--slider-progress", String(progress));
  }, [maxWidth, minWidth, width]);

  useLayoutEffect(() => {
    if (!isDragging) {
      return;
    }
    const endDrag = () => setIsDragging(false);
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [isDragging]);

  const setWidthFromSlider = (next: number) => {
    widthRef.current = next;
    setWidth(next);
    applyWidth(next);
  };

  return (
    <div className={styles.compareBlock}>
      <div className={styles.widthControl}>
        <label className={styles.legend} htmlFor={widthId}>
          Container width
        </label>
        <div className={styles.widthRow}>
          <div
            ref={sliderShellRef}
            className={styles.sliderShell}
            data-dragging={isDragging ? "" : undefined}
          >
            <div className={styles.sliderTrack} aria-hidden />
            <div className={styles.sliderTrackFill} aria-hidden />
            <div className={styles.sliderThumb} aria-hidden />
            <input
              id={widthId}
              className={styles.slider}
              type="range"
              min={minWidth}
              max={maxWidth}
              step={WIDTH_STEP}
              value={width}
              onPointerDown={() => setIsDragging(true)}
              onInput={(event) => {
                setWidthFromSlider(Number(event.currentTarget.value));
              }}
              onChange={(event) => {
                setWidthFromSlider(Number(event.currentTarget.value));
              }}
            />
          </div>
          <output className={styles.widthValue} htmlFor={widthId}>
            {width}px
          </output>
        </div>
      </div>

      <div className={styles.compare} ref={compareRef}>
        <figure className={styles.figure}>
          <figcaption>
            <code>flex-wrap: wrap</code>
          </figcaption>
          <div
            ref={wrapRef}
            className={`${styles.stage} ${styles.stageWrap}`}
          >
            <Logos />
          </div>
          <p className={styles.caption}>Follows normal wrapping.</p>
        </figure>
        <figure className={styles.figure}>
          <figcaption>
            <code>flex-wrap: balance</code>
          </figcaption>
          <div
            ref={balanceRef}
            className={`${styles.stage} ${styles.stageBalance}`}
          >
            <Logos />
          </div>
          <p className={styles.caption}>Distributes items more evenly.</p>
        </figure>
      </div>
    </div>
  );
}
