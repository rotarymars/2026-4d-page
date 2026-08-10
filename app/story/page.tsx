import type { Metadata } from "next";
import Image from "next/image";
import { characters, production, productionFacts, storyLead, synopsis } from "../content";
import { SiteFooter } from "../site-footer";
import { SiteNav } from "../site-nav";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `ストーリー | ${production.title}`,
  description: storyLead,
};

export default function Story() {
  return (
    <main className={styles.page}>
      <header className={styles.head} id="top">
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
          {synopsis.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className={styles.credit}>
            脚本：{production.playwright}
            <a href={production.scriptUrl} target="_blank" rel="noreferrer noopener">はりとら 上演台本</a>
          </p>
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

      <section className={styles.cast} aria-labelledby="cast-title">
        <div className={styles.castInner}>
          <p className={styles.eyebrow}>CHARACTERS</p>
          <h2 id="cast-title">登場人物は、<em>4人</em>。</h2>
          <ul className={styles.castList}>
            {characters.map((character, index) => (
              <li className={styles.castCard} key={character.name}>
                <span className={styles.castNumber}>0{index + 1}</span>
                <p className={styles.castName}>{character.name}</p>
                <p className={styles.castNote}>{character.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
