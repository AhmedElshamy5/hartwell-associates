"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

interface GoldLineDividerProps {
  className?: string;
}

export default function GoldLineDivider({ className }: GoldLineDividerProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();

  return (
    <div ref={ref} className={`overflow-hidden ${className ?? ""}`}>
      <motion.div
        initial={{ width: shouldReduceMotion ? "100%" : "0%" }}
        animate={isInView ? { width: "100%" } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="h-px bg-[#C9A84C]"
      />
    </div>
  );
}
