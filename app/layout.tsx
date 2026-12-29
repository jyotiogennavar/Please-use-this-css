import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import { ThemeInit } from "./components/theme-init";
import { ThemeToggle } from "./components/theme-toggle";
import "./globals.css";
import styles from "./layout.module.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Please Use This",
    template: "%s · Please Use This",
  },
  description:
    "Interactive CSS and JavaScript demos, experiments, and frontend techniques.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafbfc" },
    { media: "(prefers-color-scheme: dark)", color: "#12131a" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      data-theme="light"
      suppressHydrationWarning
    >
      <head>
        <ThemeInit />
      </head>
      <body className={styles.body}>
        <a className={styles.skipLink} href="#content">
          Skip to content
        </a>
        <header className={styles.header}>
          <div className={styles.headerInner}>
            <div className={styles.brandBlock}>
              <Link className={styles.brand} href="/">
                Please Use This
              </Link>
              <p className={styles.tagline}>
                CSS and JavaScript demos
              </p>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <main id="content" className={styles.main}>
          {children}
        </main>
      </body>
    </html>
  );
}
