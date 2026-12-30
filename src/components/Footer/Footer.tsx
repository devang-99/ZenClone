"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import styles from "./Footer.module.scss";

export default function Footer() {
  const serviceItems = [
    "Artificial Inteligence",
    "Business process services",
    "Cloud solutions",
    "Manufacturing",
    "Education",
  ];

  const consultingItems = [
    "Business consultation",
    "Experience",
    "Tech to watch",
    "Software engineering",
    "Education",
  ];

  const quickLinks = [
    "About Us",
    "Career",
    "Why Choose Us",
    "Services",
    "Contact",
  ];

  return (
    <footer className={styles.footerContainer}>
      <div className={styles.topRibbon}>
        <p>
          Over the last decade, we have helped our clients ship products for multiple platforms. We can create the software your business needs to grow!
        </p>
      </div>

      <div className={styles.mainContent}>
        <div className={styles.brandCol}>
          <div className={styles.logoWrapper}>
            <Image
              src="/zenmonk_logo.svg"
              alt="Zenmonk Brand Logo"
              width={220}
              height={280}
              className={styles.logoImg}
              style={{ width: "220px", height: "auto" }}
            />
          </div>
        </div>

        <div className={styles.servicesConsultingCol}>
          <div className={styles.sectionGroup}>
            <h3 className={styles.sectionTitle}>Services</h3>
            <div className={styles.servicesGrid}>
              {[1, 2, 3, 4].map((col) => (
                <ul key={col} className={styles.linkList}>
                  {serviceItems.map((item, idx) => (
                    <li key={idx}>
                      <Link href="#services">{item}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className={styles.sectionGroup}>
            <h3 className={styles.sectionTitle}>Consulting</h3>
            <div className={styles.consultingGrid}>
              {[1, 2].map((col) => (
                <ul key={col} className={styles.linkList}>
                  {consultingItems.map((item, idx) => (
                    <li key={idx}>
                      <Link href="#services">{item}</Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.quickLinksCol}>
          <h3 className={styles.sectionTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <Link href={`#${link.toLowerCase().replace(/\s+/g, "-")}`}>
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Interactive Subscribe & Follow */}
        <div className={styles.interactiveCol}>
          <div className={styles.subscribeSection}>
            <h3 className={styles.sectionTitle}>Subscribe US</h3>
            <p>Make the right business move.</p>
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email Address"
                aria-label="Email Address for newsletter"
                required
              />
              <button type="submit">SUBMIT</button>
            </form>
          </div>

          <div className={styles.followSection}>
            <h3 className={styles.sectionTitle}>Follow Us</h3>
            <div className={styles.socialIcons}>
              {/* Facebook */}
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.facebook}`}
                aria-label="Facebook"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.instagram}`}
                aria-label="Instagram"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* X (Twitter) */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.x}`}
                aria-label="X"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.youtube}`}
                aria-label="YouTube"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>

              {/* Skype */}
              <a
                href="https://skype.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.skype}`}
                aria-label="Skype"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.89 15.545c.427-1.144.66-2.378.66-3.665 0-5.836-4.75-10.569-10.609-10.569-1.291 0-2.531.233-3.68.658C7.94 1.34 6.425.999 4.807.999 2.152.999 0 3.143 0 5.787c0 1.611.343 3.12 1.004 4.437C.585 11.371.353 12.605.353 13.89c0 5.836 4.75 10.57 10.61 10.57 1.288 0 2.528-.232 3.676-.656 1.319.628 2.833.97 4.452.97 2.656 0 4.808-2.145 4.808-4.789 0-1.613-.343-3.123-1.009-4.44zm-7.669 3.993c-4.444.64-7.441-1.393-7.441-3.674 0-.918.665-1.621 1.632-1.621.928 0 1.488.63 1.83 1.189.479.78 1.472 1.543 3.654 1.229 1.954-.282 2.665-1.42 2.665-2.28 0-1.127-.798-1.748-2.612-2.174l-2.736-.642C7.95 10.638 7 9.278 7 7.424c0-2.639 2.453-4.524 6.452-4.524 3.753-.089 6.273 1.493 6.273 3.329 0 .845-.632 1.503-1.523 1.503-.925 0-1.4-.59-1.678-1.077-.481-.84-1.373-1.433-3.109-1.328-1.593.097-2.482.951-2.482 1.902 0 1.059.957 1.579 2.559 1.956l2.368.558c2.478.583 3.743 1.933 3.743 3.896 0 2.825-2.585 4.846-7.382 4.902z"/>
                </svg>
              </a>

              {/* LinkedIn */}
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className={`${styles.socialBtn} ${styles.linkedin}`}
                aria-label="LinkedIn"
              >
                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>© Zenmonk 2025</p>
      </div>
    </footer>
  );
}
