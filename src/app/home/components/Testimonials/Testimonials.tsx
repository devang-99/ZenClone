"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./Testimonials.module.scss";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Linda John",
      role: "Managing Director",
      avatar: "/assets/linda_face_exact.jpeg",
      quote:
        "“We are a top mobile app development company in India, known for our experienced team, innovative use of technology, and client-centric approach. We deliver high-quality projects on time and offer comprehensive services from design to maintenance, backed by industry awards and recognition.”",
    },
    {
      name: "Marcus Vance",
      role: "Chief Technology Officer",
      avatar: "/assets/marcus_face.jpeg",
      quote:
        "“Partnering with Zenmonk transformed our cloud operations. Their technical agility, proactive engineering, and commitment to delivering scalable solutions saved us months of development time.”",
    },
    {
      name: "Elena Rostova",
      role: "Product Lead",
      avatar: "/assets/elena_face.jpeg",
      quote:
        "“The design quality and user-centric architecture Zenmonk built exceeded all our expectations. Our customer engagement surged by over 40% immediately post-launch.”",
    },
    {
      name: "David Chen",
      role: "Head of Engineering",
      avatar: "/assets/david_face.jpeg",
      quote:
        "“Zenmonk delivers what they promise. Their cross-functional team brought deep engineering expertise, delivered on aggressive deadlines, and maintained outstanding code quality.”",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  const prevSlide = () => {
    setDirection("prev");
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setDirection("next");
    setCurrentIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const current = testimonials[currentIndex];

  return (
    <section className={styles.testimonialsSection} aria-label="Customer Testimonials">
      <div className={styles.container}>
        {/* Desktop Stage: 100% exact match to Group 1171278238.svg with live in-place swapping */}
        <div className={styles.desktopStage}>
          <div className={styles.stageRelative}>
            <Image
              src="/Group 1171278238_bg.svg"
              alt="Zenmonk Client Testimonials - We deliver what we promise"
              width={1920}
              height={749}
              priority
              className={styles.stageSvg}
            />

            {/* In-place Center Avatar matching cx=944.5, cy=209, r=89 of Group 1171278238.svg */}
            <div className={styles.avatarPositioner}>
              <div
                key={`avatar-${currentIndex}`}
                className={`${styles.avatarCircle} ${
                  direction === "next" ? styles.avatarNext : styles.avatarPrev
                }`}
              >
                <Image
                  src={current.avatar}
                  alt={current.name}
                  width={178}
                  height={178}
                  priority
                  className={styles.avatarImg}
                />
              </div>
            </div>

            {/* In-place Quote matching exact 502px width centered at x=945.8, y=328px of Group 1171278238.svg */}
            <div
              key={`quote-${currentIndex}`}
              className={`${styles.quotePositioner} ${
                direction === "next" ? styles.textNext : styles.textPrev
              }`}
            >
              <p className={styles.quoteText}>{current.quote}</p>
            </div>

            {/* In-place Name matching y=515px of Group 1171278238.svg */}
            <div
              key={`name-${currentIndex}`}
              className={`${styles.namePositioner} ${
                direction === "next" ? styles.textNext : styles.textPrev
              }`}
            >
              <h3 className={styles.authorName}>{current.name}</h3>
            </div>

            {/* In-place Role matching y=556px of Group 1171278238.svg */}
            <div
              key={`role-${currentIndex}`}
              className={`${styles.rolePositioner} ${
                direction === "next" ? styles.textNext : styles.textPrev
              }`}
            >
              <span className={styles.authorRole}>{current.role}</span>
            </div>

            {/* In-place Navigation Buttons matching cx=892 & cx=997, cy=640 of Group 1171278238.svg with exact Figma arrow icons */}
            <button
              className={`${styles.navBtn} ${styles.prevBtn}`}
              onClick={prevSlide}
              aria-label="Previous testimonial"
              title="Previous testimonial"
            >
              <Image
                src="/assets/figma_arrow_extracted.png"
                alt="Previous"
                width={30}
                height={30}
                className={styles.prevArrowImg}
              />
            </button>
            <button
              className={`${styles.navBtn} ${styles.nextBtn}`}
              onClick={nextSlide}
              aria-label="Next testimonial"
              title="Next testimonial"
            >
              <Image
                src="/assets/figma_arrow_extracted.png"
                alt="Next"
                width={30}
                height={30}
                className={styles.nextArrowImg}
              />
            </button>
          </div>
        </div>

        {/* Responsive mobile / tablet view (< 992px) with identical in-place swapping */}
        <div className={styles.mobileView}>
          <div className={styles.headingWrapper}>
            <h2 className={styles.heading}>
              We deliver what we <span className="accent-underline">promise</span>
            </h2>
          </div>

          <div className={styles.mobileCard}>
            <div
              key={`mob-avatar-${currentIndex}`}
              className={`${styles.avatarCircleMobile} ${
                direction === "next" ? styles.avatarNext : styles.avatarPrev
              }`}
            >
              <Image
                src={current.avatar}
                alt={current.name}
                width={110}
                height={110}
                priority
                className={styles.avatarImg}
              />
            </div>

            <div
              key={`mob-info-${currentIndex}`}
              className={`${styles.mobileText} ${
                direction === "next" ? styles.textNext : styles.textPrev
              }`}
            >
              <p className={styles.quoteTextMobile}>{current.quote}</p>
              <h3 className={styles.authorNameMobile}>{current.name}</h3>
              <span className={styles.authorRoleMobile}>{current.role}</span>
            </div>

            <div className={styles.mobileNav}>
              <button
                className={styles.navBtnMobile}
                onClick={prevSlide}
                aria-label="Previous testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
              <button
                className={styles.navBtnMobile}
                onClick={nextSlide}
                aria-label="Next testimonial"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
