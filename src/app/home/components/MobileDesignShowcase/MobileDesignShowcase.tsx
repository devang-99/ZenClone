"use client";

import React, { useState, useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { projects, Project } from "./projectsData";
import styles from "./MobileDesignShowcase.module.scss";

export default function MobileDesignShowcase() {
  // Active project controlling background crossfade and pagination
  const [activeProject, setActiveProject] = useState<Project>(projects[0]);

  // Project currently displayed in the left typography (dissolves separately)
  const [displayedProject, setDisplayedProject] = useState<Project>(projects[0]);

  // Text dissolve animation phase: 'in' | 'out'
  const [textPhase, setTextPhase] = useState<"in" | "out">("in");

  // Finite queue of unconsumed project cards (Project 01 is already active at start, so queue begins from Project 02)
  const [queue, setQueue] = useState<Project[]>(() => projects.slice(1));

  // ID of the card currently exiting
  const [exitingCardId, setExitingCardId] = useState<number | null>(null);

  // Whether the final card is executing its special detach pop-out
  const [isFinalExiting, setIsFinalExiting] = useState(false);
  
  // State for card reset animation: 'reversing' | null
  const [stackState, setStackState] = useState<"reversing" | null>(null);

  // Transition lock to prevent conflicting clicks
  const isTransitioningRef = useRef(false);

  // Trigger coordinated text dissolve transition
  const triggerTextDissolve = useCallback((nextProject: Project) => {
    setTextPhase("out");
    setTimeout(() => {
      setDisplayedProject(nextProject);
      setTextPhase("in");
    }, 220);
  }, []);

  // Handle clicking any visible card in the queue
  const handleCardClick = useCallback(
    (clickedProject: Project, clickedIndex: number) => {
      if (isTransitioningRef.current) return;
      isTransitioningRef.current = true;

      const isFinalCard = queue.length === 1;

      if (isFinalCard) {
        // ============================================================
        // LAST CARD:
        // 1. Final card scales up to main background and OPENS!
        // 2. Then the new card list reverses back in from top-left.
        // 3. NO card opens automatically! Cards only open when clicked.
        // ============================================================
        setExitingCardId(clickedProject.id);

        // Open the clicked project!
        setActiveProject(clickedProject);
        triggerTextDissolve(clickedProject);

        // After card finishes expanding to background (matched with cardScaleToMain 1200ms):
        setTimeout(() => {
          setExitingCardId(null);

          // The whole list comes after the last card: [01, 02, 03, 04]
          // Active project stays on the clicked card; no card opens automatically!
          setQueue([...projects]);
          setStackState("reversing");

          // Allow reversing animation from top-left to complete and settle
          setTimeout(() => {
            setStackState(null);
            isTransitioningRef.current = false;
          }, 1400);
        },500);
      } else {
        // ============================================================
        // NORMAL CARD SELECTION:
        // Clicked card scales up to the main card size and takes the background position
        // ============================================================
        setExitingCardId(clickedProject.id);

        // Background transfers to this clicked project!
        setActiveProject(clickedProject);
        triggerTextDissolve(clickedProject);

        // After card finishes expanding to background (matched with cardScaleToMain 1200ms)
        setTimeout(() => {
          setQueue((prevQueue) =>
            prevQueue.filter((p) => p.id !== clickedProject.id)
          );
          setExitingCardId(null);
          isTransitioningRef.current = false;
        }, 500);
      }
    },
    [queue, triggerTextDissolve]
  );

  // Handle dot indicator click
  const handleDotClick = useCallback(
    (proj: Project) => {
      if (isTransitioningRef.current || activeProject.id === proj.id) return;
      setActiveProject(proj);
      triggerTextDissolve(proj);
    },
    [activeProject.id, triggerTextDissolve]
  );

  return (
    <section id="portfolio" className={styles.showcaseSection}>
      <div className={styles.outerContainer}>
        {/* Master Showcase Container: 100vw × 100vh */}
        <div className={styles.masterCard}>
          {/* Layered Photographic Backgrounds for smooth crossfade and scale-up */}
          <div className={styles.bgContainer}>
            {projects.map((proj) => {
              const bgSrc = proj.background || proj.image;
              const isActive = activeProject.id === proj.id;
              return (
                <div
                  key={`bg-${proj.id}`}
                  className={`${styles.bgLayer} ${isActive ? styles.activeBg : ""}`}
                >
                  <Image
                    src={bgSrc}
                    alt={proj.title}
                    fill
                    priority={proj.id === 1}
                    sizes="100vw"
                    className={styles.bgImg}
                  />
                </div>
              );
            })}
          </div>

          {/* Dedicated Showcase Gradient Frame (dark only at the starting position) */}
          <div className={styles.gradientFrame} aria-hidden="true" />

          <div className={styles.gridContent}>
            {/* LEFT CONTENT AREA: Fixed vertical layout with dissolving text */}
            <div className={styles.leftCol}>
              <div className={styles.outlineNumberWrapper}>
                <span
                  className={`${styles.outlineNumber} ${styles.dissolveText} ${
                    textPhase === "out" ? styles.dissolveOut : styles.dissolveIn
                  }`}
                >
                  {displayedProject.number}
                </span>
              </div>

              <div
                className={`${styles.textContent} ${styles.dissolveText} ${
                  textPhase === "out" ? styles.dissolveOut : styles.dissolveIn
                }`}
              >
                <h2 className={styles.heading}>{displayedProject.title}</h2>
                <p className={styles.description}>
                  {displayedProject.description}
                </p>
              </div>

              {/* HIRE NOW Button: Independently positioned at bottom-left with dynamic project gradient */}
              <Link
                href="#contact"
                className={styles.hireBtn}
                style={{
                  background: displayedProject.buttonGradient || undefined,
                }}
              >
                HIRE NOW
              </Link>
            </div>

            {/* RIGHT VISUAL / CARD QUEUE AREA */}
            <div className={styles.rightCol}>
              <div
                className={styles.cardViewport}
                role="region"
                aria-label="Interactive project card queue"
              >
                <div className={styles.cardTrack}>
                  {queue.map((project, idx) => {
                    const isFront = idx === 0;
                    const isExiting = exitingCardId === project.id;

                    return (
                      <button
                        key={project.id}
                        type="button"
                        style={{ "--card-index": idx } as React.CSSProperties}
                        onClick={() => handleCardClick(project, idx)}
                        className={`${styles.card} ${isFront ? styles.frontCard : ""} ${
                          isExiting ? styles.cardExpandingToBg : ""
                        } ${stackState === "reversing" ? styles.cardReversing : ""}`}
                        aria-label={`${project.number} - ${project.title}. Click to select`}
                        aria-current={isFront ? "true" : "false"}
                        tabIndex={0}
                      >
                        <div className={styles.cardInner}>
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes="(max-width: 768px) 220px, (max-width: 1280px) 260px, 340px"
                            className={styles.cardImg}
                            priority={idx === 0 || idx === 1}
                          />

                          <div className={styles.cardTopBar}>
                            <span className={styles.badge}>{project.badge}</span>
                            <span className={styles.cardNum}>
                              {project.number}
                            </span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Pagination Indicators: Independently centered at bottom */}
          <div
            className={styles.timerControls}
            aria-label="Project pagination indicators"
          >
            {projects.map((proj) => (
              <button
                key={`dot-${proj.id}`}
                type="button"
                onClick={() => handleDotClick(proj)}
                className={`${styles.dotBtn} ${
                  activeProject.id === proj.id ? styles.activeDot : ""
                }`}
                aria-label={`Select ${proj.number}: ${proj.title}`}
                aria-current={activeProject.id === proj.id ? "true" : "false"}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


