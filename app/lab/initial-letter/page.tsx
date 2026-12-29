import type { Metadata } from "next";
import { Lora } from "next/font/google";
import { InitialLetterLab } from "./lab";

const lora = Lora({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "initial-letter lab",
  robots: { index: false, follow: false },
};

export default function InitialLetterLabPage() {
  return (
    <div className={lora.variable}>
      <InitialLetterLab />
    </div>
  );
}