"use client";

import React from "react";
import { ServiceTab } from "./types";
import styles from "./ServicesTabs.module.scss";

interface TabCardProps {
  tab: ServiceTab;
  isActive: boolean;
  onClick: () => void;
}

export default function TabCard({ tab, isActive, onClick }: TabCardProps) {
  const numThemeClass = styles[`${tab.theme}Num`] || styles.cyanNum;
  const iconThemeClass = styles[tab.theme] || styles.cyan;
  const activeClass = isActive
    ? `${styles.active} ${styles[`active_${tab.theme}`] || ""}`
    : "";

  return (
    <button
      type="button"
      role="tab"
      aria-selected={isActive}
      className={`${styles.tabCard} ${activeClass}`}
      onClick={onClick}
    >
      <div className={styles.tabLeft}>
        <div className={`${styles.tabIconWrapper} ${iconThemeClass}`}>
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {tab.id % 4 === 1 && (
              <>
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
              </>
            )}
            {tab.id % 4 === 2 && (
              <>
                <rect x="2" y="7" width="20" height="14" rx="2" />
                <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
              </>
            )}
            {tab.id % 4 === 3 && (
              <>
                <rect x="5" y="2" width="14" height="20" rx="2" />
                <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
              </>
            )}
            {tab.id % 4 === 0 && (
              <>
                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </>
            )}
          </svg>
        </div>
        <div className={styles.tabText}>
          <span className={styles.tabTitle}>{tab.title}</span>
        </div>
      </div>
      <span className={`${styles.tabNumber} ${numThemeClass}`}>
        {tab.num}
      </span>
    </button>
  );
}
