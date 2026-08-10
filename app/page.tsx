"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

const productionFacts = [
  { label: "公演", value: "都立小石川中等教育学校 4D" },
  { label: "作品", value: "4D ハンバーガーショップの野望" },
  { label: "出演", value: "4D" },
  { label: "日程", value: "9/12 - 9/13" },
];

const tickerLine = "4D BURGER SHOP ★ 9.12 SAT — 9.13 SUN ★ 都立小石川中等教育学校 4D ★ おいしいだけじゃ、終われない。★ ";

export default function Home() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isSplashLeaving, setIsSplashLeaving] = useState(false);

  useEffect(() => {
    const fadeTimer = window.setTimeout(() => setIsSplashLeaving(true), 3000);
    const removeTimer = window.setTimeout(() => setIsSplashVisible(false), 4200);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  return (
    <main className={styles.page}>
      {isSplashVisible && (
        <div className={`${styles.splash} ${isSplashLeaving ? styles.splashLeaving : ""}`} aria-hidden="true">
          <div className={styles.splashStage}>
            <Image className={styles.splashImage} src="/IMG_1798.JPG" alt="" width={924} height={1095} sizes="100vw" preload />
          </div>
          <p className={styles.splashCaption}>
            <span>都立小石川中等教育学校 4D</span>
            <span>文化祭公演 9.12 — 9.13</span>
          </p>
          <div className={styles.splashBar}>
            <span />
          </div>
        </div>
      )}

      <section className={styles.hero} id="top">
        <div className={styles.heroBurst} aria-hidden="true" />
        <div className={styles.heroStripes} aria-hidden="true" />
        <nav className={styles.nav} aria-label="ページ内ナビゲーション">
          <a className={styles.wordmark} href="#top">4D BURGER SHOP</a>
          <a className={styles.navLink} href="#story">STORY</a>
        </nav>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>都立小石川中等教育学校 4D ／ 文化祭公演</p>
            <h1>
              <span>4D</span>
              <span>ハンバーガー</span>
              <span>ショップ</span>
              <span className={styles.heroAccent}>の野望</span>
            </h1>
            <p className={styles.tagline}>おいしいだけじゃ、終われない。</p>
            <div className={styles.heroActions}>
              <a className={styles.cta} href="#story">ストーリーを見る</a>
              <p className={styles.dates}>9.12 SAT — 9.13 SUN</p>
            </div>
          </div>
          <div className={styles.heroPoster}>
            <Image className={styles.heroImage} src="/IMG_1798.JPG" alt="4D ハンバーガーショップの野望の公演ポスター" width={924} height={1095} sizes="(max-width: 900px) 80vw, 420px" preload />
          </div>
        </div>
      </section>

      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[0, 1, 2, 3].map((index) => (
            <span key={index}>{tickerLine}</span>
          ))}
        </div>
      </div>

      <section className={styles.story} id="story" aria-labelledby="story-title">
        <div className={styles.storyHeading}>
          <p className={styles.eyebrow}>ABOUT THE SHOW</p>
          <h2 id="story-title">最高の<em>一口</em>を、<br />舞台の上で。</h2>
        </div>
        <div className={styles.storyBody}>
          <p className={styles.intro}>ハンバーガーショップを舞台に、4Dのメンバーが全力で繰り広げるオリジナルステージ。にぎやかで、ちょっと欲張りで、最後まで目が離せない物語をお届けします。</p>
          <dl className={styles.facts}>
            {productionFacts.map((fact) => (
              <div className={styles.fact} key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.scene} aria-labelledby="scene-title">
        <div className={styles.sceneImageWrap}>
          <Image className={styles.sceneImage} src="/IMG_1799.JPG" alt="4D ハンバーガーショップの野望の舞台写真" width={1254} height={1254} sizes="(max-width: 760px) 100vw, 55vw" />
        </div>
        <div className={styles.sceneCopy}>
          <p className={styles.eyebrow}>ON THE MENU</p>
          <h2 id="scene-title">笑って、<br />満たされて、<br /><em>また来たくなる。</em></h2>
          <p>4Dがつくる、ここでしか味わえないステージです。</p>
        </div>
      </section>

      <footer className={styles.footer}>
        <p>都立小石川中等教育学校 4D</p>
        <p>4D ハンバーガーショップの野望</p>
      </footer>
    </main>
  );
}
