import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "testimonial scroll snap",
  description:
    "A horizontal testimonial row with start-aligned scroll snapping and simple quote cards.",
};

export default function FormScrollSnapPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Scroll-snapped testimonials"
      >
        <Demo />
      </section>
    </article>
  );
}