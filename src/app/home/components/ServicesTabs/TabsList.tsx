"use client";

import React from "react";
import { ServiceTab } from "./types";
import TabCard from "./TabCard";
import styles from "./ServicesTabs.module.scss";

interface TabsListProps {
  tabs: ServiceTab[];
  activeId: number;
  scrollProgress: number;
  onSelectTab: (id: number) => void;
}

export default function TabsList({
  tabs,
  activeId,
  scrollProgress,
  onSelectTab,
}: TabsListProps) {
  // 6 cards visible at a time in the viewport (max offset is total 12 - 6 = 6)
  const maxScrollOffset = Math.max(0, tabs.length - 6);
  // Calculate list scroll position purely from scrollProgress (0 to 1), completely independent of activeId
  const offsetIndex = Math.min(
    maxScrollOffset,
    Math.max(0, Math.floor(scrollProgress * (maxScrollOffset + 0.99)))
  );
  const CARD_HEIGHT = 94;
  const GAP = 14;
  const CARD_STEP = CARD_HEIGHT + GAP; // 94px card height + 14px gap = 108px
  const translateY = -(offsetIndex * CARD_STEP);

  return (
    <div className={styles.leftColumn}>
      {/* 6-card viewport window without counter */}
      <div className={styles.tabsWindow} role="tablist">
        <div
          className={styles.tabsTrack}
          style={{ transform: `translateY(${translateY}px)` }}
        >
          {tabs.map((tab) => (
            <TabCard
              key={tab.id}
              tab={tab}
              isActive={activeId === tab.id}
              onClick={() => onSelectTab(tab.id)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
