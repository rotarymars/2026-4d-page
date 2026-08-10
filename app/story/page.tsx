import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { production, productionFacts, storyLead } from "../content";
import { SiteNav } from "../site-nav";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `ストーリー | ${production.title}`,
  description: storyLead,
};

export default function Story() {
  return (
    <main className={styles.page}>
      <header className={styles.head}>
        <div className={styles.headBurst} aria-hidden="true" />
        <div className={styles.headStripes} aria-hidden="true" />
        <SiteNav current="/story" />
        <div className={styles.headInner}>
          <div>
            <p className={styles.eyebrow}>ABOUT THE SHOW</p>
            <h1>最高の<em>一口</em>を、<br />舞台の上で。</h1>
            <p className={styles.lead}>{production.tagline}</p>
          </div>
          <div className={styles.poster}>
            <Image className={styles.posterImage} src="/IMG_1798.JPG" alt={`${production.title}の公演ポスター`} width={924} height={1095} sizes="(max-width: 900px) 70vw, 360px" preload />
          </div>
        </div>
      </header>

      <div className={styles.body}>
        <div className={styles.prose}>
          <p>{storyLead}</p>
        </div>
        <div className={styles.aside}>
          <p className={styles.factsTitle}>公演情報</p>
          <dl className={styles.facts}>
            {productionFacts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className={styles.back}>
        <p>{production.dates}</p>
        <Link className={styles.backLink} href="/">トップへもどる</Link>
      </div>
    </main>
  );
}
