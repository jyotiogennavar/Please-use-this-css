import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "OKLCH vs HSL",
  description:
    "Compare palette ramps built in HSL and OKLCH from the same base color.",
};

export default function OklchVsHslPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="OKLCH vs HSL palette ramps"
      >
        <Demo />
      </section>
    </article>
  );
}