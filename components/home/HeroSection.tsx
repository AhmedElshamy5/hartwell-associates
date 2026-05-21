"use client";

import { useState, useCallback } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import GavelAnimation from "@/components/animations/GavelAnimation";

const HEADLINE = "When Everything\nIs At Stake,\nPrecision Matters.";

export default function HeroSection() {
  const [impacted, setImpacted] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const handleImpact = useCallback(() => setImpacted(true), []);

  const words = HEADLINE.split(/[\n\s]/).filter(Boolean);

  return (
    <section className="relative min-h-screen bg-[#1C1C1E] flex items-center overflow-hidden">
      {/* Background texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 12px)",
        }}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1C1C1E] via-[#1C1C1E] to-[#2A2A2C]" />

      {/* Gold vertical accent line */}
      <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-[#C9A84C] to-transparent opacity-60" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-28 pb-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — Text */}
          <div>
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="flex items-center gap-4 mb-8"
            >
              <div className="h-px w-12 bg-[#C9A84C]" />
              <span
                className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                Chicago, Illinois · Est. 1998
              </span>
            </motion.div>

            {/* Headline */}
            <h1
              className="text-5xl lg:text-7xl text-white leading-[1.05] mb-8"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              {shouldReduceMotion
                ? HEADLINE.split("\n").map((line, i) => (
                    <span key={i} className="block">{line}</span>
                  ))
                : HEADLINE.split("\n").map((line, lineIdx) => (
                    <span key={lineIdx} className="block overflow-hidden">
                      {line.split(" ").map((word, wordIdx) => {
                        const flatIdx = HEADLINE.split("\n").slice(0, lineIdx).join(" ").split(" ").filter(Boolean).length + wordIdx;
                        return (
                          <motion.span
                            key={wordIdx}
                            initial={{ y: 80, opacity: 0 }}
                            animate={impacted ? { y: 0, opacity: 1 } : {}}
                            transition={{
                              duration: 0.5,
                              delay: flatIdx * 0.06,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="inline-block mr-[0.3em]"
                          >
                            {word}
                          </motion.span>
                        );
                      })}
                    </span>
                  ))}
            </h1>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={impacted || shouldReduceMotion ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: shouldReduceMotion ? 0.3 : 0.8 }}
              className="text-white/60 text-lg leading-relaxed mb-10 max-w-lg"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Hartwell & Associates has represented clients in Cook County courts for over two decades. Former prosecutors. Seasoned litigators. Your first consultation is free.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={impacted || shouldReduceMotion ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: shouldReduceMotion ? 0.4 : 1.0 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#C9A84C] text-[#1C1C1E] px-8 py-4 text-sm font-semibold tracking-wide hover:bg-[#E8C97A] transition-colors duration-200"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Schedule Free Consultation
              </Link>
              <Link
                href="/practice-areas"
                className="inline-flex items-center justify-center gap-2 border border-[#C9A84C]/40 text-white px-8 py-4 text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                Our Practice Areas
              </Link>
            </motion.div>
          </div>

          {/* Right — Gavel + badge */}
          <div className="flex flex-col items-center justify-center gap-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col items-center"
            >
              <GavelAnimation onImpact={handleImpact} />
            </motion.div>

            {/* Established badge */}
            <motion.div
              initial={{ opacity: 0, rotate: -6 }}
              animate={{ opacity: 1, rotate: -6 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="relative w-36 h-36 flex items-center justify-center"
            >
              <div className="absolute inset-0 border-2 border-[#C9A84C]/40 rounded-full" />
              <div className="absolute inset-3 border border-[#C9A84C]/20 rounded-full" />
              <div className="text-center">
                <div
                  className="text-[#C9A84C] text-2xl leading-none"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Est.
                </div>
                <div
                  className="text-white text-3xl leading-none mt-1"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  1998
                </div>
                <div
                  className="text-[#C9A84C]/60 text-[9px] tracking-[0.3em] uppercase mt-1"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  Chicago, IL
                </div>
              </div>
            </motion.div>

            {/* Tagline vertical */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="hidden lg:flex flex-col items-center gap-2"
            >
              <div className="h-16 w-px bg-gradient-to-b from-[#C9A84C]/0 to-[#C9A84C]/60" />
              <p
                className="text-[#C9A84C]/60 text-xs tracking-[0.4em] uppercase"
                style={{ fontFamily: "var(--font-jetbrains)", writingMode: "vertical-rl" }}
              >
                Precision · Integrity · Results
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span
          className="text-white/30 text-[10px] tracking-[0.3em] uppercase"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-px h-8 bg-gradient-to-b from-[#C9A84C]/60 to-transparent"
        />
      </motion.div>
    </section>
  );
}
