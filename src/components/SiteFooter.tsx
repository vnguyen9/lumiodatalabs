import Link from "next/link";
import { EMAIL, LEGAL_NAME, OVERMADE, OVERMADE_URL } from "@/lib/site";
import styles from "./SiteChrome.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        <div className={styles.entity}>
          {/* Registered form, verbatim. */}
          <span className={styles.legal}>{LEGAL_NAME}</span>
          <span className={styles.copyright}>
            <span>&copy; {new Date().getFullYear()}</span>
            <span>All rights reserved</span>
          </span>
        </div>

        <nav className={styles.footerNav} aria-label="Footer">
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <Link href="/#contact">Contact</Link>
          <a href={OVERMADE_URL} target="_blank" rel="noreferrer">
            {OVERMADE} ↗
          </a>
          <Link href="/privacy">Privacy</Link>
        </nav>
      </div>
    </footer>
  );
}
