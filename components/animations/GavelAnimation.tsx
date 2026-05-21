"use client";

import { useEffect, useRef } from "react";
import { motion, useAnimation, useReducedMotion } from "framer-motion";

interface GavelAnimationProps {
  onImpact?: () => void;
}

export default function GavelAnimation({ onImpact }: GavelAnimationProps) {
  const shouldReduceMotion = useReducedMotion();
  const gavelControls = useAnimation();
  const rippleControls = useAnimation();
  const flashControls = useAnimation();
  const hasPlayed = useRef(false);

  useEffect(() => {
    if (hasPlayed.current) return;
    hasPlayed.current = true;

    if (shouldReduceMotion) {
      gavelControls.set({ rotate: 0 });
      onImpact?.();
      return;
    }

    async function sequence() {
      gavelControls.set({ rotate: 54 });
      await new Promise((r) => setTimeout(r, 550));

      await gavelControls.start({
        rotate: [54, 0, -8, 0],
        transition: {
          duration: 0.82,
          times: [0, 0.54, 0.74, 1.0],
          ease: ["easeIn", "easeOut", "easeOut", "easeOut"],
        },
      });

      onImpact?.();

      // Impact flash
      flashControls.start({
        opacity: [0.7, 0],
        scaleX: [1, 1.4],
        transition: { duration: 0.35, ease: "easeOut" },
      });

      // Shockwave ring
      rippleControls.start({
        scale: [0.6, 2.2],
        opacity: [0.5, 0],
        transition: { duration: 0.55, ease: "easeOut" },
      });
    }

    sequence();
  }, [gavelControls, rippleControls, flashControls, onImpact, shouldReduceMotion]);

  return (
    <div className="relative select-none" style={{ width: 168, height: 172 }}>
      {/* Sound block — static, always visible */}
      <svg
        className="absolute inset-0"
        viewBox="0 0 168 172"
        width={168}
        height={172}
        fill="none"
      >
        {/* Block body */}
        <rect x="10" y="150" width="148" height="16" rx="6" fill="#4A2E0A" />
        {/* Block top face highlight */}
        <rect x="10" y="150" width="148" height="5" rx="6" fill="#C9A84C" opacity="0.18" />
        {/* Block grain lines */}
        {[32, 52, 72, 96, 118, 140].map((x) => (
          <line key={x} x1={x} y1="152" x2={x} y2="164" stroke="#2E1A06" strokeWidth="0.9" opacity="0.45" />
        ))}
        {/* Bottom shadow */}
        <rect x="10" y="158" width="148" height="8" rx="4" fill="#2E1A06" opacity="0.3" />

        {/* Impact flash (gold burst on block surface) */}
        <motion.rect
          animate={flashControls}
          initial={{ opacity: 0, scaleX: 1 }}
          x="44" y="149" width="80" height="6" rx="3"
          fill="#E8C97A"
          style={{ transformOrigin: "84px 152px" }}
        />

        {/* Ripple ring centered on block */}
        <motion.ellipse
          animate={rippleControls}
          initial={{ scale: 0.6, opacity: 0 }}
          cx="84" cy="153" rx="60" ry="10"
          stroke="#C9A84C" strokeWidth="1.5" fill="none"
          style={{ transformOrigin: "84px 153px" }}
        />
      </svg>

      {/* Gavel — animated, pivot at (84, 18) in SVG space */}
      {/* Using motion.div so CSS transformOrigin is rock-solid */}
      <motion.div
        className="absolute inset-0"
        style={{ transformOrigin: "84px 18px" }}
        animate={gavelControls}
        initial={{ rotate: shouldReduceMotion ? 0 : 54 }}
      >
        <svg
          viewBox="0 0 168 172"
          width={168}
          height={172}
          fill="none"
          style={{ overflow: "visible" }}
        >
          {/* ── GRIP KNOB ── */}
          <ellipse cx="84" cy="13" rx="11" ry="8" fill="#3D2200" />
          <ellipse cx="84" cy="12" rx="9" ry="6" fill="#5C3410" />
          <ellipse cx="84" cy="11" rx="6" ry="4" fill="#7A4E18" />
          {/* Gold collar ring at grip base */}
          <rect x="77" y="19" width="14" height="3.5" rx="1.75" fill="#C9A84C" opacity="0.7" />

          {/* ── HANDLE SHAFT ── */}
          {/* Shadow strip (right side) */}
          <rect x="83" y="22" width="5" height="94" rx="2.5" fill="#7A4E18" opacity="0.6" />
          {/* Main wood */}
          <rect x="78" y="22" width="12" height="94" rx="6" fill="#B8821E" />
          {/* Left highlight (light catches here) */}
          <rect x="79" y="22" width="3" height="94" rx="1.5" fill="#E8C97A" opacity="0.28" />
          {/* Grip wrap bands */}
          {[68, 80, 92].map((y) => (
            <rect key={y} x="78" y={y} width="12" height="3" rx="1.5" fill="#4A2E0A" opacity="0.55" />
          ))}
          {/* Lower gold collar */}
          <rect x="75" y="113" width="18" height="4" rx="2" fill="#C9A84C" opacity="0.5" />

          {/* ── NECK ── */}
          <rect x="74" y="115" width="20" height="12" rx="4" fill="#9A6820" />
          <rect x="74" y="115" width="20" height="4" rx="4" fill="#E8C97A" opacity="0.2" />

          {/* ══ GAVEL HEAD ══ */}
          {/* Drop shadow */}
          <rect x="12" y="124" width="144" height="30" rx="11" fill="#1C1000" opacity="0.25" style={{ transform: "translateY(3px)" }} />

          {/* Main wood body */}
          <rect x="12" y="122" width="144" height="28" rx="10" fill="#C49030" />

          {/* Top-face highlight (catches overhead light) */}
          <rect x="12" y="122" width="144" height="9" rx="10" fill="#F0D070" opacity="0.22" />

          {/* Bottom-face shadow */}
          <rect x="14" y="138" width="140" height="12" rx="7" fill="#7A5010" opacity="0.4" />

          {/* Wood grain lines (center section only) */}
          {[44, 58, 74, 94, 108, 122].map((x) => (
            <line key={x} x1={x} y1="126" x2={x} y2="144" stroke="#8B6414" strokeWidth="0.8" opacity="0.28" />
          ))}

          {/* ── METAL END-CAP LEFT ── */}
          {/* Body */}
          <rect x="12" y="122" width="26" height="28" rx="9" fill="#8C8C8C" />
          {/* Bevel top (bright) */}
          <rect x="12" y="122" width="26" height="9" rx="9" fill="#D8D8D8" opacity="0.6" />
          {/* Bevel bottom (dark) */}
          <rect x="12" y="136" width="26" height="14" rx="6" fill="#505050" opacity="0.45" />
          {/* Thin bright strip on leading edge */}
          <rect x="12" y="122" width="4" height="28" rx="3" fill="#E0E0E0" opacity="0.35" />

          {/* ── METAL END-CAP RIGHT ── */}
          <rect x="130" y="122" width="26" height="28" rx="9" fill="#8C8C8C" />
          <rect x="130" y="122" width="26" height="9" rx="9" fill="#D8D8D8" opacity="0.6" />
          <rect x="130" y="136" width="26" height="14" rx="6" fill="#505050" opacity="0.45" />
          <rect x="152" y="122" width="4" height="28" rx="3" fill="#E0E0E0" opacity="0.35" />

          {/* Wood-metal seam lines */}
          <line x1="38" y1="122" x2="38" y2="150" stroke="#6B4F14" strokeWidth="1.5" opacity="0.3" />
          <line x1="130" y1="122" x2="130" y2="150" stroke="#6B4F14" strokeWidth="1.5" opacity="0.3" />

          {/* Center face highlight stripe */}
          <rect x="40" y="122" width="88" height="3.5" rx="1.75" fill="#F0D070" opacity="0.2" />
        </svg>
      </motion.div>
    </div>
  );
}
