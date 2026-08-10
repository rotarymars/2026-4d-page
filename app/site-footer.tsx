import Link from "next/link";
import { production } from "./content";
import styles from "./site-footer.module.css";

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
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 {production.school}</p>
        <a className={styles.toTop} href="#top">PAGE TOP ↑</a>
      </div>
    </footer>
  );
}
