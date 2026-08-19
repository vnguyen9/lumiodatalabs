"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ORG } from "@/lib/site";
import styles from "./SiteChrome.module.css";

export default function SiteHeader() {
  // Transparent over the hero, then a blurred bar once anything scrolls
  // underneath it — otherwise the links sit on top of the body copy.
  //
  // Driven by a 1px sentinel at the top of the document rather than a scroll
  // listener: the observer only fires on the two transitions that matter,
  // instead of on every frame of every scroll.
  const sentinel = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setStuck(!entry.isIntersecting),
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div ref={sentinel} className={styles.sentinel} aria-hidden="true" />

      <header className={`${styles.header} ${stuck ? styles.stuck : ""}`}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.wordmark}>
            <span className={styles.status} aria-hidden="true" />
            {ORG}
          </Link>

          <nav className={styles.nav} aria-label="Primary">
            <Link href="/#capabilities">What we do</Link>
            <Link href="/#approach">Approach</Link>
            <Link href="/#about">About</Link>
            <Link href="/#contact" className={styles.navCta}>
              Contact
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
