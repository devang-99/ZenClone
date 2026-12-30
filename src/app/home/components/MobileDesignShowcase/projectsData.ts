export interface Project {
  id: number;
  number: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  background?: string;
  buttonGradient?: string;
  accent: string;
  badge: string;
}

export const projects: Project[] = [
  {
    id: 1,
    number: "01",
    title: "Custom Mobile Design & Development",
    tagline: "High-Performance Native & Cross-Platform Apps",
    description:
      "We are a top mobile app development company in India, known for our experienced team, innovative use of technology, and client-centric approach. We deliver high-quality projects on time and offer comprehensive services from design to maintenance, backed by industry awards and recognition.",
    image: "/1.png",
    background: "/1.png",
    buttonGradient: "linear-gradient(90deg, #9369ef 0%, #d58bfb 100%)",
    accent: "#9747ff",
    badge: "iOS & Android",
  },
  {
    id: 2,
    number: "02",
    title: "Custom Dashboard & Development",
    tagline: "Scalable, Responsive & Interactive Platforms",
    description:
      "We are a top mobile app development company in India, known for our experienced team, innovative use of technology, and client-centric approach. We deliver high-quality projects on time and offer comprehensive services from design to maintenance, backed by industry awards and recognition.",
    image: "/2.png",
    background: "/2.png",
    buttonGradient: "linear-gradient(90deg, #1c92d2 0%, #7dbd3b 100%)",
    accent: "#0ea5e9",
    badge: "Responsive Web",
  },
  {
    id: 3,
    number: "03",
    title: "UI/UX Design",
    tagline: "Human-Centered Product Design & Systems",
    description:
      "Human-centered design systems, responsive wireframing, and interactive high-fidelity prototypes that drive user delight, seamless workflows, and elevate brand recognition across all devices.",
    image: "/3.png",
    background: "/3.png",
    buttonGradient: "linear-gradient(90deg, #f97316 0%, #fb923c 100%)",
    accent: "#fe7304",
    badge: "UI/UX Systems",
  },
  {
    id: 4,
    number: "04",
    title: "Enterprise AI & Fintech Solutions",
    tagline: "Data-Driven Growth & Machine Learning Systems",
    description:
      "Performance-focused enterprise architectures, real-time transaction processing, and automated machine learning workflows that maximize conversion rates, platform security, and measurable ROI.",
    image: "/4.png",
    background: "/4.png",
    buttonGradient: "linear-gradient(90deg, #10b981 0%, #34d399 100%)",
    accent: "#10b981",
    badge: "AI & Fintech",
  },
];


