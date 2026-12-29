import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { Demo } from "./demo";
import demoPage from "../demo-page.module.css";

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "hanging-punctuation",
  description:
    "Hang opening quotes into the margin so body text stays flush with the edge.",
};

// Reference snippet:
// blockquote {
//   text-indent: -0.45em;
// }
// @supports (hanging-punctuation: first) {
//   blockquote {
//     text-indent: 0;
//     hanging-punctuation: first;
//   }
// }

export default function HangingPunctuationPage() {
  return (
    <article className={`${demoPage.root} ${lora.variable}`}>
      <section
        className={demoPage.section}
        aria-label="Default quotes vs hanging punctuation"
      >
        <Demo />
      </section>
    </article>
  );
}