import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EMAIL, LEGAL_NAME, OVERMADE, OVERMADE_URL } from "@/lib/site";
import styles from "../../prose.module.css";

export const metadata: Metadata = {
  title: "Support — Dice, but better",
  description: "Help with the Dice, but better app: rolling, holding dice, sound, purchases and refunds.",
};

export default function DiceSupport() {
  return (
    <main className={styles.page}>
      <div className={styles.inner}>
        <Image
          className={styles.art}
          src="/dice-but-better/dice.png"
          alt="An ember D12, a jade D20 and a gilded ivory D6"
          width={688}
          height={256}
          priority
        />
        <p className={styles.eyebrow}>Dice, but better &middot; Support</p>
        <h1 className={styles.title}>Need a hand?</h1>
        <p className={styles.lede}>
          Dice, but better is made by one indie developer. Write to {EMAIL} with
          anything at all, and you will hear back from the person who built it.
        </p>

        <div className={styles.body}>
          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Rolling</h2>
            <p>
              Swipe across the felt to throw in that direction, tap the felt,
              or press Roll. With Shake to Roll on, a gentle shake tumbles the
              dice and a hard one sends them flying. Flip to Roll, in Settings,
              rolls when you flip the phone over.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Changing and holding dice</h2>
            <p>
              Tap a dice to open Edit Dice, where you can pick any mix of up to
              six dice from D2 to D100 and swipe each one to try its styles.
              On the tray, double-tap or press and hold a dice to keep it for
              the next roll; tap it again to let it go.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>No sound?</h2>
            <p>
              Roll sounds follow your iPhone&rsquo;s Silent Mode, so check the
              switch or Action button, and the volume. Sound effects and
              haptics can each be turned on or off in Settings.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Pro and restoring a purchase</h2>
            <p>
              Pro is a one-time purchase that unlocks every premium dice style,
              tray background, app icon and roll total style. You choose the
              price; every price unlocks the same things. If you reinstall or
              move to a new device, open Settings &rarr; Support an Indie Dev
              and tap Restore Purchases.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Refunds</h2>
            <p>
              Purchases go through Apple, so refunds do too: visit{" "}
              <a href="https://reportaproblem.apple.com">reportaproblem.apple.com</a>{" "}
              and choose the purchase.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Privacy</h2>
            <p>
              The app has no accounts and no ads. Read exactly what it collects
              in the <Link href="/dice-but-better/privacy">privacy policy</Link>.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Where the app lives</h2>
            <p>
              The dice, and everything else out of the same workshop, are at{" "}
              <a href={OVERMADE_URL}>getovermade.com</a> &mdash; the {OVERMADE}{" "}
              label, run by {LEGAL_NAME}
            </p>
          </section>
        </div>

        <p className={styles.meta}>
          {LEGAL_NAME} &middot; <a href={OVERMADE_URL}>{OVERMADE}</a> &middot;{" "}
          {EMAIL}
        </p>
      </div>
    </main>
  );
}
