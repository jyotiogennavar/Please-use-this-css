import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "interpolate-size: allow-keywords",
  description:
    "Animate height to and from auto with interpolate-size: allow-keywords on an expanding pricing card.",
};

// Reference snippet:
// .scope {
//   interpolate-size: allow-keywords;
// }
// .card {
//   height: 5.25rem;
//   overflow: hidden;
//   transition: height 0.45s ease;
// }
// .card[data-expanded="true"] {
//   height: auto;
// }

export default function InterpolateSizePage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Pricing card height animation with interpolate-size"
      >
        <Demo />
      </section>
    </article>
  );
}