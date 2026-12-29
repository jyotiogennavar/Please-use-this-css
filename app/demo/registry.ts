export type DemoStatus = "ready" | "progress";

export type DemoEntry = {
  slug: string;
  title: string;
  status: DemoStatus;
};

export const demos: DemoEntry[] = [
  { slug: "flex-wrap-balance", title: "flex-wrap: balance", status: "ready" },
  { slug: "contrast-color", title: "contrast-color()", status: "ready" },
  { slug: "oklch-vs-hsl", title: "OKLCH vs HSL", status: "ready" },
  { slug: "margin-trim", title: "margin-trim", status: "ready" },
  { slug: "gap-decorations", title: "gap decorations", status: "ready" },
  {
    slug: "interpolate-size",
    title: "interpolate-size: allow-keywords",
    status: "ready",
  },
  { slug: "initial-letter", title: "initial-letter", status: "ready" },
  {
    slug: "hanging-punctuation",
    title: "hanging-punctuation",
    status: "ready",
  },
  { slug: "mix-blend-mode", title: "mix-blend-mode", status: "progress" },
  {
    slug: "scroll-triggered-animations",
    title: "Scroll-triggered animations",
    status: "progress",
  },
  {
    slug: "form-scroll-snap",
    title: "Testimonial scroll snap",
    status: "ready",
  },
];