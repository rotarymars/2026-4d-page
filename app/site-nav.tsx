import Link from "next/link";
import styles from "./site-nav.module.css";

const links = [
  { href: "/", label: "TOP" },
  { href: "/story", label: "STORY" },
];

export function SiteNav({ current }: { current: string }) {
  return (
    <nav className={styles.nav} aria-label="サイトナビゲーション">
      <Link className={styles.wordmark} href="/">4D BURGER SHOP</Link>
      <div className={styles.links}>
        {links.map((link) => (
          <Link
            className={styles.link}
            key={link.href}
            href={link.href}
            aria-current={link.href === current ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
