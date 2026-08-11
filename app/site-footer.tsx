import Link from "next/link";
import { production } from "./content";
import styles from "./site-footer.module.css";

function InstagramGlyph() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <p className={styles.eyebrow}>{production.school}</p>
          <p className={styles.title}>
            <span>4D ハンバーガー</span>
            <span>ショップ<em>の野望</em></span>
          </p>
          <p className={styles.tagline}>{production.tagline}</p>
        </div>

        <div>
          <p className={styles.columnTitle}>PAGES</p>
          <div className={styles.column}>
            <Link href="/">トップ</Link>
            <Link href="/story">ストーリー</Link>
          </div>
        </div>

        <div>
          <p className={styles.columnTitle}>SCHEDULE</p>
          <div className={styles.column}>
            <p className={styles.dates}>{production.dates}</p>
            <p>{production.occasion}</p>
          </div>

          <p className={`${styles.columnTitle} ${styles.followTitle}`}>FOLLOW</p>
          <a
            className={styles.social}
            href={production.instagram.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`Instagram ${production.instagram.handle}`}
          >
            <InstagramGlyph />
            <span>{production.instagram.handle}</span>
          </a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 {production.school}</p>
        <a className={styles.toTop} href="#top">PAGE TOP ↑</a>
      </div>
    </footer>
  );
}
