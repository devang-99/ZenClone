"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import styles from "./FaqSection.module.scss";

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [hasAppeared, setHasAppeared] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setHasAppeared(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  const faqs = [
    {
      q: "We're just a question away from assisting you?",
      a: "Enhance your brand image with our diverse range of free business card mockups. High resolution realistic visuals for easy customization. Download now!",
    },
    {
      q: "We're just a question away from assisting you?",
      a: "Our dedicated engineering team operates across multiple time zones, ensuring continuous project delivery, fast bug turnarounds, and proactive architectural reviews.",
    },
    {
      q: "We're just a question away from assisting you?",
      a: "We offer tailored engagement models including Dedicated Engineering Squads, Time & Material, and Fixed-Price Milestones aligned directly with your business KPIs.",
    },
    {
      q: "We're just a question away from assisting you?",
      a: "Security and IP protection are fundamental. We operate under strict NDA agreements, enterprise SOC2 compliance practices, and private code repositories.",
    },
    {
      q: "We're just a question away from assisting you?",
      a: "Yes, our post-launch maintenance packages cover 24/7 server monitoring, performance tuning, OS version updates, and continuous functional improvements.",
    },
    {
      q: "We're just a question away from assisting you?",
      a: "We begin every client journey with a detailed technical discovery phase, establishing clear deliverables, communication rituals, and sprint roadmaps.",
    },
  ];

  const toggleFaq = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      ref={sectionRef}
      className={styles.faqSection}
      aria-label="Frequently Asked Questions"
    >
      <div className={styles.container}>
        <div className={styles.contentGrid}>
          {/* Left Column: Full Technical Support Specialist Illustration */}
          <div className={styles.illustrationCol}>
            <Image
              src="/Group 1171277733.svg"
              alt="Zenmonk Technical Support and Doubt Resolution"
              width={632}
              height={709}
              className={styles.mainWomanImg}
              priority={false}
            />
          </div>

          {/* Right Column: Heading, Subheading, and Accordions */}
          <div className={styles.rightCol}>
            <div className={styles.headerWrapper}>
              <h2 className={styles.heading}>
                <span className={styles.headingLine}>
                  From simple queries to complex ones,{" "}
                  <span className={styles.orangeGradient}>we&apos;re</span>
                </span>
                <span className={styles.headingLine}>
                  <span className={styles.orangeGradient}>here to help you</span>{" "}
                  every step of the way!
                </span>
              </h2>
              <h3 className={styles.subheading}>Top questions</h3>
            </div>

            <div className={styles.accordionList}>
              {faqs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div
                    key={idx}
                    className={`${styles.accordionItem} ${
                      isOpen ? styles.open : ""
                    } ${hasAppeared ? styles.dropping : styles.hiddenPreDrop}`}
                  >
                    <button
                      className={styles.accordionHeader}
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={isOpen}
                    >
                      <span className={styles.questionText}>{faq.q}</span>
                      <div className={styles.toggleIcon} aria-hidden="true">
                        {isOpen ? (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1 7H13"
                              stroke="#EC6738"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        ) : (
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M1 7H13"
                              stroke="#EC6738"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <path
                              d="M7 1V13"
                              stroke="#EC6738"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                          </svg>
                        )}
                      </div>
                    </button>
                    {isOpen && (
                      <div className={styles.accordionBody}>
                        <p>{faq.a}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
