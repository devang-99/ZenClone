"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./ProcessJourney.module.scss";

export default function ProcessJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const checkVisibility = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      // Trigger when the top of the section enters within the viewport
      if (rect.top < vh * 0.85 && rect.bottom > 0) {
        setInView(true);
        return true;
      }
      return false;
    };

    if (checkVisibility()) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.05,
      },
    );

    observer.observe(el);

    const handleScroll = () => {
      if (checkVisibility()) {
        window.removeEventListener("scroll", handleScroll);
        observer.disconnect();
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const steps = [
    {
      num: "01",
      title: "We Comprehend, Customize, and Create",
      description:
        "Understanding your unique needs to craft tailored software with precision.",
      color: "#f97316",
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#f97316"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      num: "02",
      title: "24/7 Support with Quick Response",
      description:
        "Available round the clock extending guaranteed response within 24 hours.",
      color: "#0ea5e9",
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#0ea5e9"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      num: "03",
      title: "Latest Tech Solutions for your business goals",
      description:
        "Real business results for companies with the goal of growing revenue.",
      color: "#a855f7",
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#a855f7"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 2L2 7l10 5 10-5-10-5z" />
          <path d="M2 17l10 5 10-5" />
          <path d="M2 12l10 5 10-5" />
        </svg>
      ),
    },
    {
      num: "04",
      title: "Mastering Deadlines with Focused Discipline",
      description:
        "Aiming for agile development for timely project completion at short notice.",
      color: "#22c55e",
      icon: (
        <svg
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#22c55e"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 14 10" />
          <path d="M22 4L12 14.01l-3-3" />
        </svg>
      ),
    },
  ];

  return (
    <section ref={sectionRef} id="process" className={styles.processSection}>
      <div className={styles.container}>
        <div className={styles.headingWrapper}>
          <h2 className={styles.heading}>
            Elevate your tech journey with{" "}
            <span className="accent-underline">Zenmonk</span>
          </h2>
        </div>

        <div className={styles.desktopDiagram}>
          <div
            className={`${styles.diagramWrapper} ${inView ? styles.inView : ""}`}
          >
            {/* Center Thumb Hand, Arc Wheel & Top Heading */}
            <Image
              src="/assets/process/process_center.svg"
              alt="Zenmonk Tech Journey Central Hub"
              width={1094}
              height={941}
              priority
              className={`${styles.part} ${styles.centerPart}`}
            />

            {/* Top-Left: Customize and Create */}
            <Image
              src="/assets/process/process_top_left.svg"
              alt="We Comprehend, Customize, and Create"
              width={1094}
              height={941}
              priority
              className={`${styles.part} ${styles.topLeftPart}`}
            />

            {/* Top-Right: 24/7 Support */}
            <Image
              src="/assets/process/process_top_right.svg"
              alt="24/7 Support with Quick Response"
              width={1094}
              height={941}
              priority
              className={`${styles.part} ${styles.topRightPart}`}
            />

            {/* Bottom-Left: Latest Tech Solutions */}
            <Image
              src="/assets/process/process_bottom_left.svg"
              alt="Latest Tech Solutions for your business goals"
              width={1094}
              height={941}
              priority
              className={`${styles.part} ${styles.bottomLeftPart}`}
            />

            {/* Bottom-Right: Mastering Deadlines */}
            <Image
              src="/assets/process/process_bottom_right.svg"
              alt="Mastering Deadlines with Focused Discipline"
              width={1094}
              height={941}
              priority
              className={`${styles.part} ${styles.bottomRightPart}`}
            />
          </div>
        </div>

        <div className={styles.mobileCards}>
          <div className={styles.timelineConnector} />
          {steps.map((step, idx) => (
            <div
              key={idx}
              className={styles.stepCard}
              style={{ "--step-color": step.color } as React.CSSProperties}
            >
              <div className={styles.stepImgWrapper}>
                {step.icon}
                <span className={styles.stepNum}>{step.num}</span>
              </div>
              <div className={styles.stepContent}>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
