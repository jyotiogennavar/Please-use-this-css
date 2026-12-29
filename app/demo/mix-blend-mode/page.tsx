import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "mix-blend-mode",
  description:
    "Step through mix-blend-mode values on the same three overlapping circles.",
};

// Reference snippet:
// .shape {
//   background: var(--red);
//   mix-blend-mode: multiply;
// }

export default function MixBlendModePage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="mix-blend-mode on overlapping circles"
      >
        <Demo />
      </section>
    </article>
  );
}