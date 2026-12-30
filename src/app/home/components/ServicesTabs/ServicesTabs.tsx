"use client";

import React, { useState, useEffect, useRef } from "react";
import { servicesData } from "./servicesData";
import TabsList from "./TabsList";
import ServiceDetailCard from "./ServiceDetailCard";
import styles from "./ServicesTabs.module.scss";

export default function ServicesTabs() {
  const [activeId, setActiveId] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const windowHeight = window.innerHeight;
      const totalScrollable = sectionHeight - windowHeight;

      if (totalScrollable <= 0) return;

      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / totalScrollable));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleSelectTab = (id: number) => {
    setActiveId(id);
  };

  const activeService =
    servicesData.find((t) => t.id === activeId) || servicesData[0];

  return (
    <section id="services" ref={sectionRef} className={styles.servicesSection}>
      <div className={styles.stickyWrapper}>
        <svg className={styles.hexBackground} viewBox="0 0 100 100">
          <polygon points="50 3, 90 25, 90 75, 50 97, 10 75, 10 25" />
          <polygon points="50 15, 80 32, 80 68, 50 85, 20 68, 20 32" />
          <polygon points="50 28, 70 39, 70 61, 50 72, 30 61, 30 39" />
        </svg>

        <div className={styles.container}>
          <div className={styles.headingWrapper}>
            <h2 className={styles.heading}>
              Future Proof Your Business With Our IT{" "}
              <span className="accent-underline">Services</span>
            </h2>
          </div>

          <div className={styles.contentGrid}>
            <TabsList
              tabs={servicesData}
              activeId={activeId}
              scrollProgress={scrollProgress}
              onSelectTab={handleSelectTab}
            />

            <ServiceDetailCard service={activeService} />
          </div>
        </div>
      </div>
    </section>
  );
}
