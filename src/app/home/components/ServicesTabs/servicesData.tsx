import React from "react";
import { ServiceTab } from "./types";
import styles from "./ServicesTabs.module.scss";

export const servicesData: ServiceTab[] = [
  {
    id: 1,
    num: "01",
    title: "Software Development",
    theme: "cyan",
    description:
      "Develop your online presence with Tec-Sense Web development. Innovative, successful websites that engage and convert clients set your organization Tec-Sense web development. Innovative, successful websites that engage and convert clients set your organization apart online.",
    techs: [
      {
        name: "Node.JS",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M16 2L28 9V23L16 30L4 23V9L16 2Z" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
            <text x="16" y="19" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold" fontFamily="sans-serif">JS</text>
          </svg>
        ),
      },
      {
        name: "MongoDB",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M16 3C16 3 9 10 9 18C9 24 13 28 16 29C19 28 23 24 23 18C23 10 16 3 16 3Z" stroke="#38bdf8" strokeWidth="2" />
            <path d="M16 3V29" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "Docker",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <rect x="7" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <rect x="12" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <rect x="17" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <rect x="12" y="6" width="4" height="4" rx="1" fill="#38bdf8" />
            <path d="M4 17H26C27 17 28 20 26 23C23 27 10 27 6 23C4.5 21.5 4 19 4 17Z" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "RESTful",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="10" stroke="#38bdf8" strokeWidth="2" strokeDasharray="3 3" />
            <text x="16" y="18" textAnchor="middle" fill="#38bdf8" fontSize="7" fontWeight="bold" fontFamily="sans-serif">API</text>
          </svg>
        ),
      },
      {
        name: "GIT",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="9" cy="16" r="3" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="23" cy="9" r="3" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="23" cy="23" r="3" stroke="#38bdf8" strokeWidth="2" />
            <path d="M12 16H18M18 9V23" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 2,
    num: "02",
    title: "Cloud & DevOps",
    theme: "blue",
    description:
      "Building highly scalable corporate cloud infrastructure, serverless computing solutions, and automated CI/CD pipelines. We empower organizations with fast, reliable, and user-friendly digital products that drive maximum operational efficiency.",
    techs: [
      {
        name: "AWS",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M7 16C7 11 11 8 16 8C20 8 23 10 24 13C26 13 28 15 28 18C28 21 26 23 23 23H8C5.5 23 4 21 4 18.5C4 16.5 5.5 16 7 16Z" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Kubernetes",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="10" stroke="#38bdf8" strokeWidth="2" />
            <path d="M16 6V26M6 16H26" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "Terraform",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="10 5, 16 9, 16 17, 10 13" stroke="#38bdf8" strokeWidth="1.8" />
            <polygon points="17 9, 23 13, 23 21, 17 17" stroke="#38bdf8" strokeWidth="1.8" />
            <polygon points="10 15, 16 19, 16 27, 10 23" stroke="#38bdf8" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        name: "Docker",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <rect x="7" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <rect x="12" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <rect x="17" y="11" width="4" height="4" rx="1" fill="#38bdf8" />
            <path d="M4 17H26C27 17 28 20 26 23C23 27 10 27 6 23C4.5 21.5 4 19 4 17Z" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Go",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="12" cy="16" r="6" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="21" cy="16" r="5" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 3,
    num: "03",
    title: "Mobile App Development",
    theme: "purple",
    description:
      "Delivering robust, feature-rich iOS and Android mobile solutions crafted with precision and engineered for exceptional performance, smooth interactions, and lasting user retention across all mobile screen sizes.",
    techs: [
      {
        name: "React Native",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <ellipse cx="16" cy="16" rx="11" ry="4" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(30 16 16)" />
            <ellipse cx="16" cy="16" rx="11" ry="4" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(90 16 16)" />
            <ellipse cx="16" cy="16" rx="11" ry="4" stroke="#38bdf8" strokeWidth="1.5" transform="rotate(150 16 16)" />
            <circle cx="16" cy="16" r="2" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "Flutter",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M8 16L16 8H24L14 18L24 28H16L8 20L13 15" stroke="#38bdf8" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        ),
      },
      {
        name: "Swift",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M26 21C22 25 15 27 8 23C13 22 17 19 19 15C13 17 8 14 6 9C9 12 13 13 17 12C12 9 10 5 11 2C16 8 22 11 27 10C24 13 26 18 26 21Z" stroke="#38bdf8" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        name: "Kotlin",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="6 6, 26 6, 6 26" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="26 6, 16 16, 26 26, 6 26" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 4,
    num: "04",
    title: "AI & Machine Learning",
    theme: "green",
    description:
      "Transforming enterprise workflows with tailored AI models, NLP processing pipelines, intelligent automation engines, and custom LLM applications designed to deliver unmatched business insights.",
    techs: [
      {
        name: "Python",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M15 6H20C22 6 24 8 24 10V14H18C16 14 14 16 14 18V24H10C8 24 6 22 6 20V15C6 10 10 6 15 6Z" stroke="#38bdf8" strokeWidth="1.8" />
            <circle cx="11" cy="9" r="1.5" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "PyTorch",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="10" stroke="#38bdf8" strokeWidth="2" />
            <path d="M16 9V17L21 20" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="21" cy="9" r="2" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "TensorFlow",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 4, 26 10, 26 22, 16 28, 6 22, 6 10" stroke="#38bdf8" strokeWidth="2" />
            <line x1="16" y1="4" x2="16" y2="28" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "FastAPI",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="11" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="17 6, 11 17, 16 17, 15 26, 22 14, 17 14" fill="#38bdf8" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 5,
    num: "05",
    title: "UI/UX Product Design",
    theme: "cyan",
    description:
      "Human-centered design systems, responsive wireframing, and interactive high-fidelity prototypes that drive user delight and elevate brand recognition across all devices.",
    techs: [
      {
        name: "Figma",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="11" cy="8" r="4" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="19" cy="8" r="4" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="11" cy="16" r="4" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="19" cy="16" r="4" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="11" cy="24" r="4" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Storybook",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <rect x="7" y="5" width="18" height="22" rx="3" stroke="#38bdf8" strokeWidth="2" />
            <path d="M12 11H20M12 16H18" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Framer",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="6 6, 26 6, 16 16, 26 16, 16 26, 6 26" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 6,
    num: "06",
    title: "Cybersecurity & Compliance",
    theme: "blue",
    description:
      "Protecting mission-critical digital assets with zero-trust architecture, automated threat detection, penetration testing, and robust regulatory compliance engineering.",
    techs: [
      {
        name: "OAuth 2.0",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <rect x="7" y="14" width="18" height="13" rx="3" stroke="#38bdf8" strokeWidth="2" />
            <path d="M11 14V9C11 6.2 13.2 4 16 4C18.8 4 21 6.2 21 9V14" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Vault",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="11" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="16" cy="16" r="4" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "SonarQube",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M8 24C12 20 18 20 22 24" stroke="#38bdf8" strokeWidth="2" />
            <path d="M6 18C12 12 20 12 26 18" stroke="#38bdf8" strokeWidth="2" />
            <path d="M4 12C12 4 20 4 28 12" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 7,
    num: "07",
    title: "Data Engineering",
    theme: "purple",
    description:
      "Architecting streaming data pipelines, real-time analytics dashboards, and modern enterprise data lakes that turn fragmented operational records into competitive advantages.",
    techs: [
      {
        name: "Apache Kafka",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="4" fill="#38bdf8" />
            <circle cx="8" cy="10" r="3" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="24" cy="10" r="3" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="16" cy="26" r="3" stroke="#38bdf8" strokeWidth="2" />
            <line x1="10" y1="12" x2="14" y2="14" stroke="#38bdf8" strokeWidth="1.5" />
            <line x1="22" y1="12" x2="18" y2="14" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "PostgreSQL",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <ellipse cx="16" cy="8" rx="10" ry="4" stroke="#38bdf8" strokeWidth="2" />
            <path d="M6 8V22C6 24 10.5 26 16 26C21.5 26 26 24 26 22V8" stroke="#38bdf8" strokeWidth="2" />
            <path d="M6 15C6 17 10.5 19 16 19C21.5 19 26 17 26 15" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "Snowflake",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M16 4V28M4 16H28M7 7L25 25M7 25L25 7" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 8,
    num: "08",
    title: "API & Microservices",
    theme: "green",
    description:
      "Designing modular, high-throughput microservice ecosystems and fault-tolerant API gateways with gRPC and GraphQL to power multi-platform digital infrastructures.",
    techs: [
      {
        name: "GraphQL",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 4, 27 10, 27 22, 16 28, 5 22, 5 10" stroke="#38bdf8" strokeWidth="2" />
            <polygon points="16 8, 23 20, 9 20" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "gRPC",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="10" stroke="#38bdf8" strokeWidth="2" />
            <path d="M12 12H20V20H12Z" stroke="#38bdf8" strokeWidth="1.5" />
          </svg>
        ),
      },
      {
        name: "Redis",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 6, 27 12, 16 18, 5 12" stroke="#38bdf8" strokeWidth="2" />
            <path d="M5 16L16 22L27 16M5 20L16 26L27 20" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 9,
    num: "09",
    title: "QA & Automation Testing",
    theme: "cyan",
    description:
      "Rigorous automated test pipelines, visual regression testing, performance profiling, and stress analysis guaranteeing zero-regression software delivery.",
    techs: [
      {
        name: "Cypress",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="11" stroke="#38bdf8" strokeWidth="2" />
            <path d="M11 16C11 13 13 11 16 11C19 11 20 13 20 15C20 19 14 21 14 21" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Playwright",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="10 8, 22 16, 10 24" stroke="#38bdf8" strokeWidth="2" fill="none" />
            <circle cx="14" cy="16" r="2" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "k6",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M8 8V24M8 16L18 8M8 16L18 24M22 16H25" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 10,
    num: "10",
    title: "Blockchain & Web3",
    theme: "blue",
    description:
      "Secure decentralized application development, audited smart contracts, tokenomics integration, and cryptographic protocols that ensure trust and immutability.",
    techs: [
      {
        name: "Solidity",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="11 6, 21 6, 16 14, 6 14" stroke="#38bdf8" strokeWidth="1.8" />
            <polygon points="16 14, 26 14, 21 22, 11 22" stroke="#38bdf8" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        name: "Ethereum",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 4, 23 15, 16 19, 9 15" stroke="#38bdf8" strokeWidth="1.8" />
            <polygon points="16 21, 23 17, 16 28, 9 17" stroke="#38bdf8" strokeWidth="1.8" />
          </svg>
        ),
      },
      {
        name: "IPFS",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 5, 26 11, 26 21, 16 27, 6 21, 6 11" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="16" cy="16" r="3" fill="#38bdf8" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 11,
    num: "11",
    title: "Enterprise Modernization",
    theme: "purple",
    description:
      "Refactoring legacy monoliths into cloud-native microservices with zero downtime, eliminating technical debt and future-proofing your business operations.",
    techs: [
      {
        name: "Java",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M12 24C16 26 20 24 24 22M10 20C15 22 21 20 25 18" stroke="#38bdf8" strokeWidth="2" />
            <path d="M18 6C16 9 14 11 16 14C17 11 19 9 18 6Z" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "Spring Boot",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="16 5, 27 11, 27 21, 16 27, 5 21, 5 11" stroke="#38bdf8" strokeWidth="2" />
            <path d="M12 16L15 19L20 13" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "Azure",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <polygon points="6 23, 14 6, 21 16, 26 23" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
    ],
  },
  {
    id: 12,
    num: "12",
    title: "IoT & Embedded Solutions",
    theme: "green",
    description:
      "End-to-end IoT software architectures, telemetry dashboards, edge firmware engineering, and hardware-cloud communication protocols for connected ecosystems.",
    techs: [
      {
        name: "Rust",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="16" cy="16" r="10" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="16" cy="16" r="4" stroke="#38bdf8" strokeWidth="2" />
          </svg>
        ),
      },
      {
        name: "MQTT",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <path d="M8 12C12 8 20 8 24 12M11 16C14 13 18 13 21 16M14 20C15 19 17 19 18 20" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="16" cy="24" r="1.5" fill="#38bdf8" />
          </svg>
        ),
      },
      {
        name: "C++",
        iconSvg: (
          <svg viewBox="0 0 32 32" fill="none" className={styles.techIcon}>
            <circle cx="13" cy="16" r="8" stroke="#38bdf8" strokeWidth="2" />
            <path d="M22 14V18M20 16H24M27 14V18M25 16H29" stroke="#38bdf8" strokeWidth="1.8" />
          </svg>
        ),
      },
    ],
  },
];
