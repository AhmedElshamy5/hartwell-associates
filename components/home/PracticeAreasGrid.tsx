"use client";

import { motion } from "framer-motion";
import DocumentCard from "@/components/animations/DocumentCard";
import GoldLineDivider from "@/components/animations/GoldLineDivider";
import { Briefcase, Shield, Heart, Building2, Scale } from "lucide-react";

const areas = [
  {
    title: "Corporate Law",
    description: "From entity formation to mergers and acquisitions, we handle the legal infrastructure that businesses depend on.",
    icon: <Briefcase size={28} />,
  },
  {
    title: "Criminal Defense",
    description: "Jonathan Hartwell spent eight years as a Cook County prosecutor. He knows how the other side thinks.",
    icon: <Shield size={28} />,
  },
  {
    title: "Family Law",
    description: "Divorce, custody arrangements, adoption proceedings. Sarah Chen handles each case with the discretion they require.",
    icon: <Heart size={28} />,
  },
  {
    title: "Real Estate Law",
    description: "Residential closings to large commercial transactions — we've handled over $2 billion in real estate matters.",
    icon: <Building2 size={28} />,
  },
  {
    title: "Personal Injury",
    description: "Elena Vasquez has recovered over $85 million for injured clients. She doesn't settle for less than clients deserve.",
    icon: <Scale size={28} />,
  },
];

export default function PracticeAreasGrid() {
  return (
    <section className="bg-[#FAF8F4] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              What We Do
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl text-[#1C1C1E] max-w-xl leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Five Practice Areas. One Standard.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-[#1C1C1E]/60 max-w-xs leading-relaxed text-sm"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Hover each card to see what that practice area covers. Every case gets the same level of preparation.
            </motion.p>
          </div>

          <GoldLineDivider className="mt-10" />
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {areas.slice(0, 3).map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <DocumentCard {...area} />
            </motion.div>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {areas.slice(3).map((area, i) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i + 3) * 0.1 }}
            >
              <DocumentCard {...area} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
