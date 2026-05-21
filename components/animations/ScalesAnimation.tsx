"use client";

import { useEffect } from "react";
import { motion, useAnimation, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

const benefits = [
  { side: "left", text: "20+ Years", sub: "Cook County Courts" },
  { side: "right", text: "500+ Cases", sub: "Successfully Resolved" },
  { side: "left", text: "98%", sub: "Client Satisfaction" },
  { side: "right", text: "24/7", sub: "Attorney Access" },
];

export default function ScalesAnimation() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const shouldReduceMotion = useReducedMotion();
  const leftArmControls = useAnimation();
  const rightArmControls = useAnimation();

  useEffect(() => {
    if (!isInView) return;

    if (shouldReduceMotion) {
      leftArmControls.set({ rotate: 0 });
      rightArmControls.set({ rotate: 0 });
      return;
    }

    async function sequence() {
      // Tip left down
      await leftArmControls.start({ rotate: 12, transition: { duration: 1.2, ease: "easeInOut" } });
      rightArmControls.start({ rotate: -12, transition: { duration: 1.2, ease: "easeInOut" } });
      await new Promise((r) => setTimeout(r, 600));
      // Come to balance
      await Promise.all([
        leftArmControls.start({ rotate: 0, transition: { duration: 1, ease: "easeInOut" } }),
        rightArmControls.start({ rotate: 0, transition: { duration: 1, ease: "easeInOut" } }),
      ]);
    }

    sequence();
  }, [isInView, leftArmControls, rightArmControls, shouldReduceMotion]);

  return (
    <div ref={ref} className="flex flex-col items-center">
      {/* Scales SVG */}
      <div className="relative w-80 h-48 mb-12">
        <svg viewBox="0 0 320 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          {/* Center pole */}
          <line x1="160" y1="20" x2="160" y2="140" stroke="#C9A84C" strokeWidth="2" />
          {/* Base */}
          <rect x="130" y="140" width="60" height="8" rx="2" fill="#C9A84C" />
          <rect x="120" y="148" width="80" height="6" rx="2" fill="#A8892E" />

          {/* Top pivot point */}
          <circle cx="160" cy="20" r="5" fill="#C9A84C" />

          {/* Left arm */}
          <motion.g
            animate={leftArmControls}
            initial={{ rotate: 0 }}
            style={{ originX: "160px", originY: "20px" }}
          >
            <line x1="160" y1="20" x2="60" y2="80" stroke="#C9A84C" strokeWidth="2" />
            {/* Left pan chain */}
            <line x1="60" y1="80" x2="60" y2="100" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Left pan */}
            <ellipse cx="60" cy="108" rx="28" ry="8" fill="none" stroke="#C9A84C" strokeWidth="1.5" />
            <path d="M32 108 Q60 118 88 108" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
          </motion.g>

          {/* Right arm */}
          <motion.g
            animate={rightArmControls}
            initial={{ rotate: 0 }}
            style={{ originX: "160px", originY: "20px" }}
          >
            <line x1="160" y1="20" x2="260" y2="80" stroke="#C9A84C" strokeWidth="2" />
            {/* Right pan chain */}
            <line x1="260" y1="80" x2="260" y2="100" stroke="#C9A84C" strokeWidth="1.5" strokeDasharray="3 3" />
            {/* Right pan */}
            <ellipse cx="260" cy="108" rx="28" ry="8" fill="none" stroke="#C9A84C" strokeWidth="1.5" />
            <path d="M232 108 Q260 118 288 108" stroke="#C9A84C" strokeWidth="1.5" fill="none" />
          </motion.g>
        </svg>
      </div>

      {/* Benefits grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
        {benefits.map((b, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 + i * 0.15 }}
            className="text-center"
          >
            <div
              className="text-3xl text-[#C9A84C] mb-1"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {b.text}
            </div>
            <div className="text-xs text-white/50 tracking-wide" style={{ fontFamily: "var(--font-jetbrains)" }}>
              {b.sub}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
