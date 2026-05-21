"use client";

import { motion } from "framer-motion";
import { useReducedMotion } from "framer-motion";
import Link from "next/link";

interface DocumentCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href?: string;
}

export default function DocumentCard({ title, description, icon, href = "/practice-areas" }: DocumentCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Link href={href}>
      <motion.div
        className="relative bg-[#1C1C1E] border border-[#C9A84C]/10 overflow-hidden cursor-pointer group"
        whileHover={shouldReduceMotion ? {} : { borderColor: "rgba(201, 168, 76, 0.4)" }}
        transition={{ duration: 0.2 }}
      >
        {/* Main card content */}
        <div className="p-8 min-h-[220px] relative z-10">
          <div className="text-[#C9A84C] mb-5 transition-transform duration-300 group-hover:-translate-y-1">
            {icon}
          </div>
          <h3
            className="text-2xl text-white mb-3 leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            {title}
          </h3>
          <p className="text-sm text-white/50 leading-relaxed">{description}</p>
        </div>

        {/* Document paper that slides up on hover */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 bg-[#FAF8F4] p-6"
          initial={{ y: "100%" }}
          whileHover={shouldReduceMotion ? {} : { y: "0%" }}
          transition={{ duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* Paper lines */}
          <div className="space-y-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="h-px bg-[#1C1C1E]/15"
                style={{ width: i === 4 ? "60%" : "100%" }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between">
            <span
              className="text-xs text-[#1C1C1E]/60 tracking-widest uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Learn More
            </span>
            <span className="text-[#C9A84C]">→</span>
          </div>
        </motion.div>

        {/* Gold corner accent */}
        <div className="absolute top-0 right-0 w-8 h-8">
          <div className="absolute top-0 right-0 w-full h-px bg-[#C9A84C]/40" />
          <div className="absolute top-0 right-0 w-px h-full bg-[#C9A84C]/40" />
        </div>
      </motion.div>
    </Link>
  );
}
