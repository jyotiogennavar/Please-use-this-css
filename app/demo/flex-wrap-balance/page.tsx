import type { Metadata } from "next";
import { Compare } from "./compare";
import demoPage from "../demo-page.module.css";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "flex-wrap: balance",
  description:
    "Prevent awkward wrapping of flex items by distributing them more evenly across lines.",
};

// Reference snippet:
// .tags {
//   display: flex;
//   flex-wrap: wrap;
//   flex-wrap: balance;
//   gap: 8px;
// }

export default function FlexWrapBalancePage() {
  return (
    <article className={demoPage.root}>
      <section className={demoPage.section} aria-label="Wrap vs balance">
        <Compare />
      </section>
    </article>
  );
}
