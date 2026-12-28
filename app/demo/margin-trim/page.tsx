import type { Metadata } from "next";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

export const metadata: Metadata = {
  title: "margin-trim",
  description:
    "Remove unwanted margins at the beginning and end of a container without :first-child and :last-child overrides.",
};

// Reference snippet:
// .card {
//   margin-trim: block;
//   padding: 0.85rem;
// }
// .card > * {
//   margin-block: 1.25rem;
// }

export default function MarginTrimPage() {
  return (
    <article className={demoPage.root}>
      <section
        className={demoPage.section}
        aria-label="Default margins vs margin-trim"
      >
        <Demo />
      </section>
    </article>
  );
}
