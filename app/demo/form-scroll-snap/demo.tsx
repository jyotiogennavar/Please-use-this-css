"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import styles from "./page.module.css";

const testimonials = [
  {
    quote:
      "The snap row made our onboarding quotes feel intentional—one story at a time, no carousel chrome.",
    name: "Maya Chen",
    role: "Design lead, Harbor Co.",
  },
  {
    quote:
      "We shipped the horizontal scroll in an afternoon. Start snap plus peeking neighbors did the persuasion work.",
    name: "Jonah Okonkwo",
    role: "Frontend, Northline",
  },
  {
    quote:
      "Clients finally read testimonials instead of skimming a wall of logos. The active card scale is subtle but obvious.",
    name: "Priya Nair",
    role: "Founder, Studio Kite",
  },
  {
    quote:
      "Keyboard and trackpad both feel native. Our QA stopped filing scroll bugs on the marketing page.",
    name: "Ellis Hart",
    role: "Engineering, Fieldnote",
  },
  {
    quote:
      "Simple cards, no dots-and-arrows UI—but people still understand it’s a carousel. That’s the sweet spot.",
    name: "Sam Deluca",
    role: "Product, Open Cache",
  },
] as const;

function readActiveIndex(root: HTMLElement, cards: HTMLElement[]) {
  const rootRect = root.getBoundingClientRect();
  const style = getComputedStyle(root);
  const padStart = Number.parseFloat(style.paddingLeft);
  const padEnd = Number.parseFloat(style.paddingRight);
  const snapStart = rootRect.left + (Number.isNaN(padStart) ? 0 : padStart);
  const snapEnd = rootRect.right - (Number.isNaN(padEnd) ? 0 : padEnd);
  const lastIndex = cards.length - 1;

  let bestIndex = 0;
  let bestDistance = Infinity;

  for (const card of cards) {
    const index = Number(card.getAttribute("data-index"));
    if (Number.isNaN(index)) continue;

    const cardRect = card.getBoundingClientRect();
    const distance =
      index === lastIndex
        ? Math.abs(cardRect.right - snapEnd)
        : Math.abs(cardRect.left - snapStart);

    if (distance < bestDistance) {
      bestDistance = distance;
      bestIndex = index;
    }
  }

  return bestIndex;
}

export function Demo() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const scrollRafRef = useRef<number | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);

  const syncActiveFromScroll = useCallback(() => {
    const root = scrollerRef.current;
    const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
    if (!root || !cards.length) return;

    const index = readActiveIndex(root, cards);
    setActiveIndex(index);
  }, []);

  const finishScrolling = useCallback(() => {
    setIsScrolling(false);
    syncActiveFromScroll();
  }, [syncActiveFromScroll]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const onScroll = () => {
      setIsScrolling(true);

      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(() => {
        scrollRafRef.current = null;
        syncActiveFromScroll();
      });

      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
      scrollEndTimerRef.current = window.setTimeout(finishScrolling, 80);
    };

    const onScrollEnd = () => {
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
        scrollEndTimerRef.current = null;
      }
      finishScrolling();
    };

    root.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("scrollend", onScrollEnd);
    syncActiveFromScroll();

    return () => {
      root.removeEventListener("scroll", onScroll);
      root.removeEventListener("scrollend", onScrollEnd);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
    };
  }, [syncActiveFromScroll, finishScrolling]);

  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;

    const onWheel = (event: WheelEvent) => {
      if (document.activeElement !== root) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      if (event.deltaY === 0) return;
      event.preventDefault();
      root.scrollLeft += event.deltaY;
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    return () => root.removeEventListener("wheel", onWheel);
  }, []);

  const scrollToCard = useCallback((index: number) => {
    const node = cardRefs.current[index];
    if (!node) return;

    setIsScrolling(true);
    node.scrollIntoView({
      behavior: "auto",
      block: "nearest",
      inline: index === testimonials.length - 1 ? "end" : "start",
    });

    requestAnimationFrame(() => {
      setActiveIndex(index);
      setIsScrolling(false);
    });
  }, []);

  const onScrollerKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;

    let delta = 0;
    if (event.key === "ArrowRight" || event.key === "PageDown") delta = 1;
    if (event.key === "ArrowLeft" || event.key === "PageUp") delta = -1;
    if (delta === 0) return;

    const next = Math.min(
      testimonials.length - 1,
      Math.max(0, activeIndex + delta),
    );
    event.preventDefault();
    scrollToCard(next);
  };

  return (
    <div className={styles.demo}>
      <div className={styles.figure}>
        <div className={styles.stageShell}>
          <div
            className={`${styles.stage} ${isScrolling ? styles.stageScrolling : ""}`}
            ref={scrollerRef}
            tabIndex={0}
            role="region"
            aria-label="Testimonial carousel. Focus here, then use arrow keys to change slides."
            onKeyDown={onScrollerKeyDown}
          >
            {testimonials.map((item, index) => (
              <article
                key={item.name}
                className={styles.card}
                ref={(node) => {
                  cardRefs.current[index] = node;
                }}
                data-index={index}
                data-active={activeIndex === index}
              >
                <blockquote className={styles.quote}>
                  <p>{item.quote}</p>
                </blockquote>
                <footer className={styles.attribution}>
                  <span className={styles.name}>{item.name}</span>
                  <span className={styles.role}>{item.role}</span>
                </footer>
              </article>
            ))}
          </div>

          <nav className={styles.stepRail} aria-label="Testimonial slides">
            <div className={styles.stepRailHeader}>
              <span className={styles.stepRailCaption}>Slide</span>
              <span className={styles.stepIndexLive}>
                <span className={styles.counter}>{activeIndex + 1}</span> /{" "}
                <span className={styles.counter}>{testimonials.length}</span>
              </span>
            </div>
            <ol className={styles.stepDots}>
              {testimonials.map((item, index) => (
                <li key={item.name}>
                  <button
                    type="button"
                    className={styles.stepDotButton}
                    data-active={index === activeIndex}
                    aria-label={`Show testimonial from ${item.name}`}
                    aria-current={index === activeIndex ? "step" : undefined}
                    onClick={() => scrollToCard(index)}
                  >
                    <span className={styles.stepDot} />
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <p className={styles.scrollHint}>
            Click the row, then flick sideways or use your wheel. Slides{" "}
            <span className={styles.scrollHintNowrap}>1–4</span> snap to the
            start; the last snaps to the end.
          </p>
        </div>
      </div>
    </div>
  );
}