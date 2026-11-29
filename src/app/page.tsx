import LightField from "@/components/LightField";
import {
  ABOUT,
  CAPABILITIES,
  CONTACT_HELP,
  EMAIL,
  LEGAL_NAME,
  HERO_ACCENT,
  HERO_LEAD,
  HERO_SUB,
  ORG,
  OVERMADE,
  OVERMADE_BLURB,
  OVERMADE_URL,
  PRINCIPLES,
} from "@/lib/site";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main>
      <section className={styles.hero}>
        <LightField />

        <div className={styles.heroInner}>
          <h1 className={styles.headline}>
            {HERO_LEAD} <em>{HERO_ACCENT}</em>
          </h1>
          <p className={styles.heroSub}>{HERO_SUB}</p>
          <a className={styles.heroCta} href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
        </div>
      </section>

      <section className={styles.section} id="capabilities">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>What we do</p>
          <h2 className={styles.sectionTitle}>
            Three areas, and the seams between them.
          </h2>

          <ul className={styles.cards}>
            {CAPABILITIES.map((cap) => (
              <li key={cap.id} className={styles.card}>
                <h3 className={styles.cardTitle}>{cap.title}</h3>
                <p className={styles.cardBody}>{cap.body}</p>
                <ul className={styles.detail}>
                  {cap.detail.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${styles.section} ${styles.alt}`} id="approach">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>How we work</p>
          <h2 className={styles.sectionTitle}>
            Opinions earned from things that broke.
          </h2>

          <ul className={styles.principles}>
            {PRINCIPLES.map((principle) => (
              <li key={principle.title} className={styles.principle}>
                <h3 className={styles.principleTitle}>{principle.title}</h3>
                <p className={styles.principleBody}>{principle.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section} id="about">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>About</p>
          <div className={styles.about}>
            <h2 className={styles.sectionTitle}>{ORG}</h2>
            <div className={styles.aboutBody}>
              {ABOUT.map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}

              <div className={styles.overmade}>
                <h3 className={styles.asideTitle}>Also from us</h3>
                <p className={styles.asideBody}>{OVERMADE_BLURB}</p>
                <a
                  className={styles.mail}
                  href={OVERMADE_URL}
                  target="_blank"
                  rel="noreferrer"
                >
                  {OVERMADE} ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.alt}`} id="contact">
        <div className={styles.inner}>
          <p className={styles.eyebrow}>Contact</p>

          <div className={styles.contact}>
            <div>
              <h2 className={styles.sectionTitle}>
                Tell us what you are trying to build.
              </h2>
              <p className={styles.contactBody}>
                We do not run a contact form. Email reaches us directly and
                keeps the whole thread in one place. We read everything that
                arrives and aim to reply within a few business days.
              </p>

              <a className={styles.mail} href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>

              <p className={styles.entity}>{LEGAL_NAME}</p>
            </div>

            <div className={styles.aside}>
              <h3 className={styles.asideTitle}>What helps to include</h3>
              <p className={styles.asideBody}>
                None of it is required, but the more you describe up front, the
                more useful the first reply will be.
              </p>
              <ul className={styles.detail}>
                {CONTACT_HELP.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
