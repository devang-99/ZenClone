import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./FeaturesLaptop.module.scss";

export default function FeaturesLaptop() {
  const features = [
    {
      title: "Customizable workflow",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      ),
      bgClass: styles.cyanBg,
    },
    {
      title: "Quality web development",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="6" />
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
        </svg>
      ),
      bgClass: styles.purpleBg,
    },
    {
      title: "24x7 customer support",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
          <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
        </svg>
      ),
      bgClass: styles.greenBg,
    },
    {
      title: "Deliver project on time",
      icon: (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      bgClass: styles.blueBg,
    },
  ];

  return (
    <section className={styles.featuresSection}>
      <div className={styles.container}>
        <div className={styles.leftCol}>
          <h2 className={styles.heading}>
            Maximizing Your Business Potential With{" "}
            <span className="accent-underline">Expert IT Solutions.</span>
          </h2>

          <p className={styles.subtext}>
            Welcome to Zenmonk, where Software Innovation meets professionalism
            and solution oriented mindset. We are fluent in your language,
            proficient in leading-edge technologies, and dedicated to delivering
            measurable results.
          </p>

          <div className={styles.cardsGrid}>
            {features.map((feat, idx) => (
              <div key={idx} className={styles.featureCard}>
                <div className={`${styles.iconWrapper} ${feat.bgClass}`}>
                  {feat.icon}
                </div>
                <span className={styles.cardTitle}>{feat.title}</span>
              </div>
            ))}
          </div>

          <Link href="#services" className={styles.exploreBtn}>
            EXPLORE SERVICES
          </Link>
        </div>

        <div className={styles.rightCol}>
          <Image
            src="/Group 1171278294.svg"
            alt="Zenmonk Dashboard Platform on Laptop"
            width={670}
            height={498}
            className={styles.laptopImg}
          />
        </div>
      </div>
    </section>
  );
}
