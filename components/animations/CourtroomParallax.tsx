"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export default function CourtroomParallax() {
  const ref = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });

  const y1 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-30, 30]);
  const y2 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-60, 60]);
  const y3 = useTransform(scrollYProgress, [0, 1], shouldReduceMotion ? [0, 0] : [-15, 15]);

  return (
    <div ref={ref} className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Far background columns */}
      <motion.svg
        style={{ y: y1 }}
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-[0.04]"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Columns */}
        {[100, 300, 500, 700, 900, 1100, 1300].map((x, i) => (
          <g key={i}>
            <rect x={x} y="100" width="40" height="700" fill="white" />
            <ellipse cx={x + 20} cy="100" rx="26" ry="20" fill="white" />
            <rect x={x - 20} y="80" width="80" height="20" fill="white" />
          </g>
        ))}
        {/* Arch */}
        <path d="M0 300 Q720 0 1440 300" stroke="white" strokeWidth="4" fill="none" />
        {/* Floor lines */}
        <line x1="0" y1="800" x2="1440" y2="800" stroke="white" strokeWidth="2" />
        <line x1="0" y1="820" x2="1440" y2="820" stroke="white" strokeWidth="1" />
      </motion.svg>

      {/* Mid layer */}
      <motion.svg
        style={{ y: y2 }}
        viewBox="0 0 1440 900"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full opacity-[0.03]"
        preserveAspectRatio="xMidYMid slice"
      >
        {/* Seal/medallion */}
        <circle cx="720" cy="450" r="120" stroke="white" strokeWidth="2" />
        <circle cx="720" cy="450" r="100" stroke="white" strokeWidth="1" />
        <circle cx="720" cy="450" r="80" stroke="white" strokeWidth="0.5" />
        {/* Eagle wings hint */}
        <path d="M620 420 Q670 380 720 400 Q770 380 820 420" stroke="white" strokeWidth="2" fill="none" />
      </motion.svg>

      {/* Foreground grid pattern */}
      <motion.div
        style={{
          y: y3,
          backgroundImage: "repeating-linear-gradient(0deg, white 0px, white 1px, transparent 1px, transparent 80px), repeating-linear-gradient(90deg, white 0px, white 1px, transparent 1px, transparent 80px)",
        }}
        className="absolute inset-0 opacity-[0.02]"
      />
    </div>
  );
}
