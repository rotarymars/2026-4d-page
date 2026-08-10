"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { production, productionFacts, storyLead } from "./content";
import { InlineScript } from "./inline-script";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";
import styles from "./page.module.css";

const tickerLine = `4D BURGER SHOP ★ ${production.dates} ★ ${production.school} ★ ${production.tagline}★ `;

const SPLASH_IMAGE_ID = "splash-poster";
// Runs while the browser parses this element, so on a playing load the poster starts
// downloading as early as a normal src would, and on every other load never at all.
const splashImageScript = `{var n=document.getElementById("${SPLASH_IMAGE_ID}");if(n&&document.documentElement.dataset.splash==="show")n.src="/IMG_1798.JPG"}`;

export default function Home() {
  const [isSplashVisible, setIsSplashVisible] = useState(true);
  const [isSplashLeaving, setIsSplashLeaving] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Not opted into the intro: the markup stays mounted but display:none, so
    // there is nothing to time and the image is never fetched.
    if (root.dataset.splash !== "show") return;

    const fadeTimer = window.setTimeout(() => setIsSplashLeaving(true), 3000);
    const removeTimer = window.setTimeout(() => {
      // Consumed on the way out, so navigating back to this page does not replay it.
      delete root.dataset.splash;
      setIsSplashVisible(false);
    }, 4200);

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
            {/*
              A hidden <img> is still fetched by the browser, even lazy and display:none,
              so the poster is left src-less and wired up by the script below only on the
              loads that actually play the intro. That rules out next/image here.
            */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img id={SPLASH_IMAGE_ID} className={styles.splashImage} alt="" width={924} height={1095} suppressHydrationWarning />
            <InlineScript html={splashImageScript} />
          </div>
          <p className={styles.splashCaption}>
            <span>{production.school}</span>
            <span>{production.occasion} 9.12 — 9.13</span>
          </p>
          <div className={styles.splashBar}>
            <span />
          </div>
        </div>
      )}

      <section className={styles.hero} id="top">
        <div className={styles.heroBurst} aria-hidden="true" />
        <div className={styles.heroStripes} aria-hidden="true" />
        <SiteNav current="/" />
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>{production.school} ／ {production.occasion}</p>
            <h1>
              <span>4D</span>
              <span>ハンバーガー</span>
              <span>ショップ</span>
              <span className={styles.heroAccent}>の野望</span>
            </h1>
            <p className={styles.tagline}>{production.tagline}</p>
            <div className={styles.heroActions}>
              <Link className={styles.cta} href="/story">ストーリーを見る</Link>
              <p className={styles.dates}>{production.dates}</p>
            </div>
          </div>
          <div className={styles.heroPoster}>
            <Image className={styles.heroImage} src="/IMG_1798.JPG" alt={`${production.title}の公演ポスター`} width={924} height={1095} sizes="(max-width: 900px) 80vw, 420px" preload />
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

      <section className={styles.story} aria-labelledby="story-title">
        <div className={styles.storyHeading}>
          <p className={styles.eyebrow}>ABOUT THE SHOW</p>
          <h2 id="story-title">最高の<em>一口</em>を、<br />舞台の上で。</h2>
        </div>
        <div className={styles.storyBody}>
          <div className={styles.storyText}>
            <p className={styles.intro}>{storyLead}</p>
            <Link className={styles.cta} href="/story">ストーリーを読む</Link>
          </div>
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
          <Image className={styles.sceneImage} src="/IMG_1799.JPG" alt="4D のロゴ" width={1254} height={1254} sizes="(max-width: 760px) 100vw, 55vw" />
        </div>
        <div className={styles.sceneCopy}>
          <p className={styles.eyebrow}>ON THE MENU</p>
          <h2 id="scene-title">ご注文は、<br /><em>お笑い</em>で。</h2>
          <p>学生、店長、店員、そして強盗。<br />4人がつくる、ハンバーガーショップのある一日。</p>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
