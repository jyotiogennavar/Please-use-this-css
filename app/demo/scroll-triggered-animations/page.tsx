import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "Scroll-triggered animations",
  description:
    "Start time-based CSS animations when an element enters a scroll range—no IntersectionObserver required.",
};

// Reference snippet:
// .card {
//   timeline-trigger: --reveal view()
//     entry 100% exit 0%;
//   animation: fade-in 0.5s;
//   animation-trigger: --reveal;
// }

export default function ScrollTriggeredAnimationsPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Scroll-triggered card reveals"
      >
        <Demo />
      </section>
    </article>
  );
}