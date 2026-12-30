import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Hero.module.scss";

export default function Hero() {
  return (
    <section className={styles.heroSection}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <h1 className={styles.title}>
            Super Charge Your<br />
            Business Growth With<br />
            <span className={styles.orangeHighlight}>
              Efficient, Intelligent, Versatile
            </span>
            Software Innovations
          </h1>

          <p className={styles.description}>
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout.
          </p>

          <Link href="#services" className={styles.exploreBtn}>
            <span>EXPLORE MORE</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>

        <div className={styles.rightCol}>
          <div className={styles.ambientGlow} />

          <div className={styles.visualStage}>
            <Image
              src="/Group 1171278428 (1).svg"
              alt="Zenmonk Innovation Shapes Background"
              width={698}
              height={526}
              className={styles.heroBgSvg}
              priority
            />

            <Image
              src="/assets/hero_woman.png"
              alt="Zenmonk Software Innovation Expert"
              width={683}
              height={816}
              className={styles.heroWoman}
              priority
              style={{ width: "165%", maxWidth: "none", height: "auto" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
