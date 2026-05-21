"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

interface CounterProps {
  target: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  label: string;
  sublabel?: string;
  dark?: boolean; // true = dark labels (for light backgrounds), false = light labels
}

export function Counter({
  target,
  suffix = "",
  prefix = "",
  duration = 2000,
  label,
  sublabel,
  dark = true,
}: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const shouldReduceMotion = useReducedMotion();
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!isInView || started) return;
    setStarted(true);

    if (shouldReduceMotion) {
      setCount(target);
      return;
    }

    const startTime = performance.now();
    const step = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(target);
    };
    requestAnimationFrame(step);
  }, [isInView, target, duration, started, shouldReduceMotion]);

  const labelColor = dark ? "text-[#1C1C1E]" : "text-white";
  const sublabelColor = dark ? "text-[#1C1C1E]/55" : "text-white/45";

  return (
    <div ref={ref} className="text-center">
      <div
        className="text-5xl lg:text-6xl text-[#C9A84C] mb-2"
        style={{ fontFamily: "var(--font-cormorant)" }}
      >
        {prefix}{count.toLocaleString()}{suffix}
      </div>
      <div className={`text-base font-medium mb-1 ${labelColor}`} style={{ fontFamily: "var(--font-cormorant)" }}>
        {label}
      </div>
      {sublabel && (
        <div className={`text-xs tracking-wider ${sublabelColor}`} style={{ fontFamily: "var(--font-jetbrains)" }}>
          {sublabel}
        </div>
      )}
    </div>
  );
}
