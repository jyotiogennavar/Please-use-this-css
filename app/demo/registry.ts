export type DemoStatus = "ready" | "progress";

export type DemoEntry = {
  slug: string;
  title: string;
  status: DemoStatus;
};

export const demos: DemoEntry[] = [
  { slug: "flex-wrap-balance", title: "flex-wrap: balance", status: "ready" },
  { slug: "contrast-color", title: "contrast-color()", status: "ready" },
  { slug: "margin-trim", title: "margin-trim", status: "ready" },
  { slug: "gap-decorations", title: "gap decorations", status: "ready" },
  {
    slug: "scroll-triggered-animations",
    title: "Scroll-triggered animations",
    status: "progress",
  },
];