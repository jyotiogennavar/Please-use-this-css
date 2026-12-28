import Link from "next/link";
import demoPage from "./demo/demo-page.module.css";
import styles from "./demo/demo-list.module.css";
import { demos } from "./demo/registry";

export default function Home() {
  return (
    <div className={demoPage.root}>
      <ul className={styles.list}>
        {demos.map((demo) => (
          <li key={demo.slug} className={styles.item}>
            <Link className={styles.link} href={`/demo/${demo.slug}`}>
              <span
                className={`${styles.tag} ${
                  demo.status === "ready" ? styles.tagReady : styles.tagProgress
                }`}
              >
                {demo.status === "ready" ? "Ready" : "In progress"}
              </span>
              <span className={styles.title}>{demo.title}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}