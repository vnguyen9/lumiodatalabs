import type { Metadata } from "next";
import { EMAIL, LEGAL_NAME, ORG } from "@/lib/site";
import styles from "../prose.module.css";

export const metadata: Metadata = {
  title: `Privacy — ${ORG}`,
  description: `How ${ORG} handles data on this website. The short version: the site collects nothing.`,
};

export default function Privacy() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Privacy</p>
        <h1 className={styles.title}>What this site collects.</h1>
        <p className={styles.lede}>
          Nothing, in the ordinary sense. This is a static website with no
          accounts, no forms, no cookies, and no analytics. The detail below
          explains what that means and what still gets recorded anyway.
        </p>

        <div className={styles.body}>
          <section className={styles.block}>
            <h2 className={styles.blockTitle}>No cookies or tracking</h2>
            <p>
              The site sets no cookies and uses no local storage. There is no
              analytics package, no tag manager, no advertising pixel, and no
              third-party embed that could observe you. Nothing here follows you
              to another website.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>No third-party requests</h2>
            <p>
              Typefaces are served from this domain rather than fetched from a
              font provider, so loading a page does not tell anyone else that
              you visited. Every asset comes from the same origin as the page.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Server logs</h2>
            <p>
              The site is hosted on Vercel, which records standard request logs
              — IP address, timestamp, requested URL, and user agent — as part of
              operating and securing the platform. We do not use those logs to
              build a profile of visitors, and we do not combine them with any
              other source. Their retention is governed by Vercel as our hosting
              provider.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Email you send us</h2>
            <p>
              If you write to us, your message and address are held in our email
              provider so that we can reply and keep a record of the
              correspondence. We use it for that purpose only. We do not add you
              to a mailing list, and we do not sell, rent, or share your details
              with anyone.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Your choices</h2>
            <p>
              You can ask us what correspondence we hold from you, ask for it to
              be corrected, or ask us to delete it. Write to {EMAIL} and we will
              action it.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Changes</h2>
            <p>
              If this policy changes, the updated version will be posted here
              with a new date. Questions about any of it can go to {EMAIL}.
            </p>
          </section>
        </div>

        <p className={styles.meta}>
          {LEGAL_NAME} &middot; Last updated August 2026
        </p>
      </div>
    </main>
  );
}
