import React from "react";
import Image from "next/image";
import styles from "./ClientLogos.module.scss";

export default function ClientLogos() {
  const clients = [
    { name: "Client Partner 1", src: "/Frame 1171277870.svg", width: 197, height: 102 },
    { name: "Client Partner 2", src: "/Frame 1171277890.svg", width: 197, height: 100 },
    { name: "Client Partner 3", src: "/Frame 1171277891.svg", width: 197, height: 104 },
    { name: "Client Partner 4", src: "/Frame 1171277892.svg", width: 197, height: 104 },
    { name: "Client Partner 5", src: "/Frame 1171277893.svg", width: 197, height: 111 },
    { name: "Client Partner 6", src: "/Frame 1171277894.svg", width: 197, height: 104 },
    { name: "Client Partner 7", src: "/Frame 1171277895.svg", width: 197, height: 100 },
    { name: "Client Partner 8", src: "/Frame 1171277896.svg", width: 197, height: 102 },
  ];

  const duplicatedClients = [...clients, ...clients];

  return (
    <section className={styles.logosSection} aria-label="Trusted Clients">
      <div className={styles.container}>
        <h2 className={styles.heading}>
          Fuelling client success that{" "}
          <span className={styles.orangeText}>adapts, evolves, and excels.</span>
        </h2>
      </div>

      <div className={styles.marqueeWrapper}>
        <div className={styles.marqueeTrack}>
          <div className={styles.marqueeGroup}>
            {duplicatedClients.map((client, idx) => (
              <div key={`logo-1-${idx}`} className={styles.logoItem}>
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>

          <div className={styles.marqueeGroup} aria-hidden="true">
            {duplicatedClients.map((client, idx) => (
              <div key={`logo-2-${idx}`} className={styles.logoItem}>
                <Image
                  src={client.src}
                  alt={`${client.name} logo`}
                  width={client.width}
                  height={client.height}
                  style={{ width: "auto", height: "auto" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
