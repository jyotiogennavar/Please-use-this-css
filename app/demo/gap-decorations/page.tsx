import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "gap decorations",
  description:
    "Draw dividers between Grid and Flexbox items without adding borders to individual elements.",
};

// Reference snippet:
// .grid {
//   display: grid;
//   gap: 16px;
//   column-rule: 1px solid #ddd;
//   row-rule: 1px solid #ddd;
// }

export default function GapDecorationsPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Blog cards: item borders vs gap decorations"
      >
        <Demo />
      </section>
    </article>
  );
}
