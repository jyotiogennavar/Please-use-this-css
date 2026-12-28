import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "contrast-color()",
  description:
    "Automatically choose black or white text based on the background color.",
};

// Reference snippet:
// .badge {
//   background: var(--swatch);
//   color: white;
//   color: contrast-color(var(--swatch));
// }

export default function ContrastColorPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Fixed white vs contrast-color()"
      >
        <Demo />
      </section>
    </article>
  );
}
