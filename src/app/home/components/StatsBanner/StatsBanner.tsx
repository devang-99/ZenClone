"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./StatsBanner.module.scss";

interface StatCounterProps {
  end: number;
  suffix?: string;
  isStarted: boolean;
  duration?: number;
  formatComma?: boolean;
}

function StatCounter({
  end,
  suffix = "",
  isStarted,
  duration = 1800,
  formatComma = false,
}: StatCounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isStarted) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Smooth ease-out cubic curve
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    animationFrameId = requestAnimationFrame(step);

    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [end, duration, isStarted]);

  const formatted = formatComma ? count.toLocaleString("en-US") : count.toString();

  return (
    <span>
      {formatted}
      {suffix}
    </span>
  );
}

export default function StatsBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={styles.statsSection}
      aria-label="Global Impact and Metrics"
    >
      {/* Animated Earth background layer */}
      <div className={styles.bgWrapper} aria-hidden="true">
        <div
          className={`${styles.earthBg} ${inView ? styles.earthVisible : ""}`}
        />
        <div className={styles.overlay} />
      </div>

      <div className={styles.container}>
        {/* Left main highlight */}
        <div className={styles.mainCol}>
          <h2 className={styles.title}>
            Team Across the Globe
            <br />
            Run on Atlassian
          </h2>
          <div className={styles.bigStat}>
            <StatCounter
              end={100000}
              suffix="+"
              isStarted={inView}
              duration={1800}
              formatComma
            />
          </div>
          <p className={styles.caption}>
            Companies team power collaboration with Zenmonk
          </p>
        </div>

        {/* Middle Column */}
        <div className={styles.statCol}>
          <div className={styles.statItem}>
            <div className={styles.num}>
              <StatCounter
                end={200}
                suffix="+"
                isStarted={inView}
                duration={1600}
              />
            </div>
            <p className={styles.label}>
              Countries have companies that use Zenmonk
            </p>
          </div>
          <div className={styles.statItem}>
            <div className={styles.num}>
              <StatCounter
                end={80}
                suffix="%"
                isStarted={inView}
                duration={1600}
              />
            </div>
            <p className={styles.label}>
              of Fortune 500 companies use Zenmonk product
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className={styles.statCol}>
          <div className={styles.statItem}>
            <div className={styles.num}>
              <StatCounter
                end={200}
                suffix="+"
                isStarted={inView}
                duration={1800}
              />
            </div>
            <p className={styles.label}>
              Countries have companies that use Zenmonk
            </p>
          </div>
          <div className={styles.statItem}>
            <div className={styles.num}>
              <StatCounter
                end={80}
                suffix="%"
                isStarted={inView}
                duration={1800}
              />
            </div>
            <p className={styles.label}>
              of Fortune 500 companies use Zenmonk product
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
