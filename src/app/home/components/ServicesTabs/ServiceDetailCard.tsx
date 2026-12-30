"use client";

import React from "react";
import Link from "next/link";
import { ServiceTab } from "./types";
import styles from "./ServicesTabs.module.scss";

interface ServiceDetailCardProps {
  service: ServiceTab;
}

export default function ServiceDetailCard({ service }: ServiceDetailCardProps) {
  return (
    <div className={styles.detailCard} key={service.id}>
      <div className={styles.detailHeader}>
        <h3 className={styles.detailTitle}>{service.title}</h3>
      </div>

      <p className={styles.detailText}>{service.description}</p>

      <div className={styles.techRow}>
        {service.techs.map((tech, idx) => (
          <div key={idx} className={styles.techItem}>
            {tech.iconSvg}
            <span>{tech.name}</span>
          </div>
        ))}
      </div>

      <Link href="#contact" className={styles.getStartedBtn}>
        GET STARTED
      </Link>
    </div>
  );
}
