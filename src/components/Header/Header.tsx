"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Header.module.scss";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showHeader, setShowHeader] = useState(true);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollDifference = currentScrollY - lastScrollY.current;
      if (currentScrollY <= 0) {
        setShowHeader(true);
      }
      else if (scrollDifference > 5) {
        setShowHeader(false);
        setMobileMenuOpen(false);
      }
      else if (scrollDifference < -5) {
        setShowHeader(true);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`${styles.headerWrapper} ${
        showHeader ? styles.visible : styles.hidden
      }`}
    >
      <div className={styles.container}>
        <Link href="/" className={styles.logoLink} aria-label="Zenmonk Home">
          <Image
            src="/zenmonk_logo.svg"
            alt="Zenmonk Logo"
            width={58}
            height={74}
            className={styles.logoImg}
            priority
            style={{ width: "auto", height: "54px" }}
          />
        </Link>

        <nav className={styles.navPill} aria-label="Main Navigation">
          <Link href="#services" className={styles.navLink}>
            Services
            <svg
              className={styles.dropdownArrow}
              viewBox="0 0 10 6"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M1 1L5 5L9 1"
                stroke="#334155"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <Link href="#about" className={styles.navLink}>
            About
          </Link>

          <Link href="#careers" className={styles.navLink}>
            Careers
          </Link>

          <Link href="#process" className={styles.navLink}>
            How we work
          </Link>
        </nav>

        <Link href="#contact" className={styles.ctaButton}>
          Contact Us
        </Link>

        <button
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle Navigation Menu"
          aria-expanded={mobileMenuOpen}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className={`${styles.mobileMenu} ${styles.open}`}>
          <Link
            href="#services"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>

          <Link
            href="#about"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            About
          </Link>

          <Link
            href="#careers"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            Careers
          </Link>

          <Link
            href="#process"
            className={styles.mobileNavLink}
            onClick={() => setMobileMenuOpen(false)}
          >
            How we work
          </Link>

          <Link
            href="#contact"
            className={styles.mobileCta}
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact Us
          </Link>
        </div>
      )}
    </header>
  );
}
