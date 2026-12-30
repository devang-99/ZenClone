"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import styles from "./ClientSatisfaction.module.scss";

/* ------------------------------------------------------------------ */
/*  CONTENT — edit titles, text, colors, and on-screen position here   */
/* ------------------------------------------------------------------ */
type CardInfo = {
  id: string;
  title: string;
  description: string;
  color: string;
  left: number;   // % position on the journey board
  top: number;    // % position on the journey board
  width: number;  // % width of the card
  trigger: number; // 0-100, how far along the curve before this card appears
};

const CARDS: CardInfo[] = [
  {
    id: "frustration",
    title: "Previous Work Frustration",
    description:
      "Want business growth? But, not satisfied with the results. Don't worry! Zenmonk got you all covered with result-driven business strategies.",
    color: "#0092FF",
    left: 10.078,
    top: 45.754,
    width: 20.167,
    trigger: 16,
  },
  {
    id: "engagement",
    title: "Engagement And Resolution",
    description:
      "Want business growth? But, not satisfied with the results. Don't worry! Zenmonk got you all covered with result-driven business strategies.",
    color: "#FF7A00",
    left: 29.484,
    top: 83.503,
    width: 20.167,
    trigger: 40,
  },
  {
    id: "expectations",
    title: "Exceeding Expectations",
    description:
      "Want business growth? But, not satisfied with the results. Don't worry! Zenmonk got you all covered with result-driven business strategies.",
    color: "#9B00E8",
    left: 42.964,
    top: 38.88,
    width: 20.167,
    trigger: 63,
  },
  {
    id: "success",
    title: "Celebrating Success",
    description:
      "Want business growth? But, not satisfied with the results. Don't worry! Zenmonk got you all covered with result-driven business strategies.",
    color: "#2EA800",
    left: 70.531,
    top: 48.971,
    width: 20.167,
    trigger: 90,
  },
];

/* ------------------------------------------------------------------ */
/*  PIN SHAPES — the exact SVG artwork for each speech-bubble pin.     */
/*  One entry per card above, in the same order. This is the only      */
/*  "messy" part (hand-drawn bezier paths from the design file) —      */
/*  everything else in this file is plain logic.                      */
/* ------------------------------------------------------------------ */
type PinShape = {
  gradient: { x1: number; y1: number; x2: number; y2: number; from: string; to: string };
  shadowColor: string;
  outerPath: string; // the colored speech-bubble outline
  innerPath: string; // the white circle inside it
  transformOrigin: string; // "x y", used so the pop-in animation scales from the pin's center
  emoji: { src: string; x: number; y: number; width: number; height: number };
};

const PIN_SHAPES: PinShape[] = [
  {
    // Pin 1: Previous Work Frustration
    gradient: { x1: 306.563, y1: 694.241, x2: 472.214, y2: 706.529, from: "#4FD0FF", to: "#0092FF" },
    shadowColor: "#0092FF",
    outerPath:
      "M468.662 672.749C482.706 715.731 458.642 762.34 414.914 776.852C371.185 791.364 324.352 768.284 310.308 725.301C296.264 682.319 320.327 635.711 364.056 621.199C368.537 619.712 373.05 618.619 377.558 617.903L392.69 600.95L406.479 618.361C434.783 623.808 459.186 643.748 468.662 672.749Z",
    innerPath:
      "M415.443 767.074C451.024 751.898 468.174 709.253 453.747 671.822C439.321 634.392 398.781 616.352 363.2 631.528C327.618 646.704 310.468 689.349 324.895 726.779C339.321 764.21 379.861 782.25 415.443 767.074Z",
    transformOrigin: "389.5px 696.2px",
    emoji: { src: "/Emoji GIF/emoji-sad.300931e6.gif", x: 348.242, y: 655.196, width: 83.7377, height: 87.7157 },
  },
  {
    // Pin 2: Engagement And Resolution
    gradient: { x1: 678.727, y1: 701.72, x2: 840.289, y2: 690.797, from: "#FFB100", to: "#FF5C00" },
    shadowColor: "#FF5C00",
    outerPath:
      "M812.791 635.25C846.475 664.669 849.934 715.824 820.515 749.508C809.467 762.159 795.353 770.546 780.25 774.53L763.194 796.349L749.515 776.606C734.016 774.69 718.905 768.279 706.257 757.233C672.572 727.815 669.114 676.66 698.532 642.975C727.951 609.29 779.106 605.832 812.791 635.25Z",
    innerPath:
      "M808.517 744.953C835.8 717.669 835.8 673.434 808.517 646.15C781.233 618.867 737 618.867 709.716 646.15C682.433 673.434 682.433 717.669 709.716 744.953C737 772.236 781.233 772.236 808.517 744.953Z",
    transformOrigin: "759.5px 701.1px",
    emoji: { src: "/Emoji GIF/emoji-think.0df44978.gif", x: 717.289, y: 654.313, width: 84.1549, height: 83.7992 },
  },
  {
    // Pin 3: Exceeding Expectations
    gradient: { x1: 1031.65, y1: 622.813, x2: 1185.82, y2: 608.672, from: "#D900B1", to: "#7E00B0" },
    shadowColor: "#7E00B0",
    outerPath:
      "M1125.29 542.061C1166.99 550.193 1193.35 589.454 1184.15 629.752C1174.96 670.051 1133.7 696.127 1091.99 687.995C1050.29 679.862 1023.94 640.602 1033.13 600.303C1038.19 578.122 1052.97 560.25 1072.18 550.02L1083.55 526.595L1102.32 540.94C1109.83 540.221 1117.55 540.552 1125.29 542.061Z",
    innerPath:
      "M1132.19 675.998C1165 662.128 1180.81 623.151 1167.51 588.942C1154.21 554.732 1116.84 538.243 1084.03 552.114C1051.23 565.984 1035.42 604.96 1048.72 639.17C1062.02 673.38 1099.39 689.868 1132.19 675.998Z",
    transformOrigin: "1108.6px 611.4px",
    emoji: { src: "/Emoji GIF/emoji-smile.b3c6803b.gif", x: 1070.25, y: 574.906, width: 77.1984, height: 80.1717 },
  },
  {
    // Pin 4: Celebrating Success
    gradient: { x1: 1380.38, y1: 363.443, x2: 1540.19, y2: 352.862, from: "#C0D900", to: "#11B000" },
    shadowColor: "#11B000",
    outerPath:
      "M1513.08 297.9C1546.35 327.043 1549.7 377.644 1520.56 410.92C1517.53 414.386 1514.26 417.528 1510.8 420.342L1509.49 444.844L1486.1 433.992C1459.91 442.87 1429.84 437.931 1407.54 418.403C1374.26 389.259 1370.91 338.659 1400.06 305.383C1429.2 272.107 1479.8 268.756 1513.08 297.9Z",
    innerPath:
      "M1484.5 420.858C1519.87 406.519 1536.92 366.224 1522.58 330.857C1508.24 295.49 1467.94 278.444 1432.58 292.783C1397.21 307.123 1380.16 347.418 1394.5 382.785C1408.84 418.152 1449.14 435.198 1484.5 420.858Z",
    transformOrigin: "1460.3px 356.8px",
    emoji: { src: "/Emoji GIF/emoji-happy.2b13f48a.gif", x: 1416.52, y: 316.347, width: 83.2354, height: 82.8836 },
  },
];

/* ------------------------------------------------------------------ */
/*  ANIMATION SETTINGS                                                 */
/* ------------------------------------------------------------------ */
const CURVE_LENGTH = 1583; // total length of the teal path (used to "draw" it in)
const ANIMATION_DURATION = 3000; // ms
const START_DELAY = 0; // ms pause before the animation kicks off
const ARROWHEAD_TRIGGER = 98; // % progress at which the arrowhead pops in

// Smooth start/end, matches the original motion
function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                     */
/* ------------------------------------------------------------------ */
export default function ClientSatisfaction() {
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const startedRef = useRef(false);

  // Single source of truth: how far the animation has played, 0-100.
  // Everything else (path drawing, which pins/cards are visible, the
  // arrowhead) is just derived from this one number.
  const [progress, setProgress] = useState(0);

  const playAnimation = useCallback(() => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    setProgress(0);
    const startTime = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - startTime) / ANIMATION_DURATION);
      setProgress(easeInOutCubic(t) * 100);
      if (t < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  // Auto-play the first time the section scrolls into view
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !startedRef.current) {
          startedRef.current = true;
          setTimeout(playAnimation, START_DELAY);
        }
      },
      { threshold: 0.15 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [playAnimation]);

  const isAnimating = progress > 0 && progress < 100;
  const dashOffset = CURVE_LENGTH * (1 - progress / 100);
  const arrowVisible = progress >= ARROWHEAD_TRIGGER;

  return (
    <section
      ref={sectionRef}
      className={styles.satisfactionSection}
      aria-label="The Evolution of Client Satisfaction"
    >
      <div className={styles.container}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.mainHeading}>
            The Evolution of Client{" "}
            <span className={styles.highlightText}>
              Satisfaction
              <svg
                className={styles.underlineCurve}
                viewBox="0 0 230 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M 4 14 C 65 3, 165 3, 226 14"
                  stroke="#FF7A00"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>
          <p className={styles.subHeading}>
            We are a top mobile app development company in India, known for our proven journey to client success.
          </p>
        </div>

        <div className={styles.journeyBoard}>
          <svg
            className={styles.journeySvg}
            viewBox="0 0 1920 982"
            fill="none"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {PIN_SHAPES.map((shape, i) => (
                <PinDefs key={i} index={i} shape={shape} />
              ))}
            </defs>

            <circle cx="171" cy="684.7" r="18.5" fill="#24C9BB" className={styles.anchorDot} />

            <path
              d="M 171 684.7 C 351 712, 620 738, 883.5 683.7 C 1147 629, 1405 493, 1563 195"
              fill="none"
              stroke="#24C9BB"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray={CURVE_LENGTH}
              strokeDashoffset={dashOffset}
              className={styles.curvePath}
            />

            {PIN_SHAPES.map((shape, i) => (
              <Pin key={CARDS[i].id} index={i} shape={shape} visible={progress >= CARDS[i].trigger} />
            ))}

            <polygon
              points="1577.27,167 1543.51,188.847 1579.31,207.158"
              fill="#24C9BB"
              className={`${styles.arrowHead} ${arrowVisible ? styles.arrowHeadVisible : ""}`}
            />
          </svg>

          {CARDS.map((card) => (
            <TextCard key={card.id} card={card} visible={progress >= card.trigger} />
          ))}
        </div>

        <button
          onClick={playAnimation}
          disabled={isAnimating}
          className={styles.floatingReplayBtn}
          aria-label="Replay Client Satisfaction journey animation"
          title="Replay journey animation"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={isAnimating ? styles.spinning : ""}
          >
            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67" />
          </svg>
          <span>Replay Journey</span>
        </button>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  SMALL SUB-COMPONENTS                                               */
/* ------------------------------------------------------------------ */

// Gradient + drop-shadow filter for one pin, referenced by its outer path
function PinDefs({ index, shape }: { index: number; shape: PinShape }) {
  const { gradient, shadowColor } = shape;
  return (
    <>
      <linearGradient
        id={`pin${index}_gradient`}
        x1={gradient.x1}
        y1={gradient.y1}
        x2={gradient.x2}
        y2={gradient.y2}
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor={gradient.from} />
        <stop offset="1" stopColor={gradient.to} />
      </linearGradient>
      <filter id={`shadow_pin${index}`} x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="10" stdDeviation="14" floodColor={shadowColor} floodOpacity="0.25" />
      </filter>
    </>
  );
}

// One speech-bubble pin with its emoji, shown/hidden by the `visible` flag
function Pin({ index, shape, visible }: { index: number; shape: PinShape; visible: boolean }) {
  return (
    <g
      className={`${styles.pinGroup} ${visible ? styles.pinVisible : styles.pinHidden}`}
      style={{ transformOrigin: shape.transformOrigin }}
    >
      <path d={shape.outerPath} fill={`url(#pin${index}_gradient)`} filter={`url(#shadow_pin${index})`} />
      <path d={shape.innerPath} fill="white" />
      <image
        href={shape.emoji.src}
        x={shape.emoji.x}
        y={shape.emoji.y}
        width={shape.emoji.width}
        height={shape.emoji.height}
        preserveAspectRatio="xMidYMid meet"
      />
    </g>
  );
}

// The title + description card that appears next to each pin
function TextCard({ card, visible }: { card: CardInfo; visible: boolean }) {
  return (
    <div
      className={`${styles.textCard} ${styles[`card-${card.id}`]} ${
        visible ? styles.cardVisible : styles.cardHidden
      }`}
      style={{ left: `${card.left}%`, top: `${card.top}%`, width: `${card.width}%` }}
    >
      <h3 className={styles.cardTitle} style={{ color: card.color }}>
        {card.title}
      </h3>
      <p className={styles.cardDesc}>{card.description}</p>
    </div>
  );
}