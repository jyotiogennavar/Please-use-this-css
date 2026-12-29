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
  title: "initial-letter",
  description:
    "Drop caps with initial-letter: set how many lines the cap occupies and where its baseline sits.",
};

export default function InitialLetterPage() {
  return (
    <article className={`${demoPage.root} ${lora.variable}`}>
      <section
        className={demoPage.section}
        aria-label="initial-letter drop caps"
      >
        <Demo />
      </section>
    </article>
  );
}