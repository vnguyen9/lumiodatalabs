import type { Metadata } from "next";
import Image from "next/image";
import { EMAIL, LEGAL_NAME, OVERMADE, OVERMADE_URL } from "@/lib/site";
import styles from "../../prose.module.css";

export const metadata: Metadata = {
  title: "Privacy — Dice, but better",
  description: "What the Dice, but better app collects. The short version: anonymous usage statistics, which you can turn off.",
};

export default function DicePrivacy() {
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
        <p className={styles.eyebrow}>Dice, but better &middot; Privacy</p>
        <h1 className={styles.title}>What the app collects.</h1>
        <p className={styles.lede}>
          Very little. Dice, but better has no accounts, no ads and no tracking
          across other apps or websites. It sends anonymous usage statistics so
          we can see which features people use, and you can turn that off at
          any time.
        </p>

        <div className={styles.body}>
          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Anonymous usage statistics</h2>
            <p>
              The app uses Google Analytics for Firebase to count how it is
              used: for example, that a roll happened and with how many dice,
              which screens were opened, which dice styles were tried, and
              which settings were changed. With those events Google records an
              app-instance identifier, the device model and iOS version, and an
              approximate location (country or city) derived from the network
              address. Nothing is linked to your name, Apple Account, email or
              contacts, and the app never reads the advertising identifier.
            </p>
            <p>
              We use these statistics only to improve the app. Google processes
              them on our behalf under its own terms, and keeps event data for
              the retention period set in our Analytics account, no longer than
              14 months.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Turning it off</h2>
            <p>
              Open Settings in the app and switch off Share Anonymous Usage.
              From that moment the app sends nothing. Builds from TestFlight or
              Xcode never send statistics at all.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Purchases</h2>
            <p>
              The optional Pro unlock is sold through the App Store. Apple
              handles the payment; we never see your card or Apple Account
              details. Analytics records that a purchase happened and at which
              price, so we know which prices people choose.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>What stays on your device</h2>
            <p>
              Your dice, styles, settings and roll history are stored only on
              your device. Shake to Roll and Flip to Roll read the motion
              sensors while the app is open, to notice a shake or a flip; that
              motion data is never stored or sent anywhere.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Children</h2>
            <p>
              The app is suitable for all ages and collects no personal
              information from anyone, including children.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Your choices and questions</h2>
            <p>
              Because the statistics are not linked to you, we cannot look up
              or single out your data, but you can stop it at any time with the
              setting above, or delete the app to remove everything stored on
              your device. Questions about any of this can go to {EMAIL}.
            </p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Changes</h2>
            <p>
              If this policy changes, the updated version will be posted here
              with a new date.
            </p>
          </section>
        </div>

        <p className={styles.meta}>
          {LEGAL_NAME} &middot;{" "}
          <a href={OVERMADE_URL}>{OVERMADE}</a> &middot; Last updated November
          2026
        </p>
      </div>
    </main>
  );
}
