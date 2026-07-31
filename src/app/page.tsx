import LightField from "@/components/LightField";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <LightField />

      <div className={styles.layer}>
        <header className={styles.wordmark}>
          <span className={styles.status} aria-hidden="true" />
          Lumio Data Labs
        </header>

        <div className={styles.center}>
          <h1 className={styles.headline}>
            We built the data systems behind names you already know.{" "}
            <em>Now we&rsquo;re building something fun.</em>
          </h1>

          <p className={styles.sub}>
            Years of work for big tech and the Fortune 100 &mdash; and the day
            job still gets the good hours. This is the nights-and-weekends
            corner, where we get to be curious instead of correct. Nothing to
            show yet.
          </p>
        </div>

        <footer className={styles.footer}>
          <a className={styles.mail} href="mailto:hello@lumiodatalabs.com">
            hello@lumiodatalabs.com
          </a>
          <span className={styles.tuned}>No roadmap</span>
        </footer>
      </div>
    </main>
  );
}
