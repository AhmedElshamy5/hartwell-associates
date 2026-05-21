"use client";

import { motion } from "framer-motion";
import ScalesAnimation from "@/components/animations/ScalesAnimation";
import GoldLineDivider from "@/components/animations/GoldLineDivider";

const differentiators = [
  {
    number: "01",
    title: "Former Prosecution Experience",
    body: "Jonathan Hartwell spent eight years as a Cook County prosecutor before switching sides. That institutional knowledge shapes how every defense case at this firm is built.",
  },
  {
    number: "02",
    title: "No Volume Practice",
    body: "The firm maintains a deliberately limited caseload. Every client gets direct attorney access — not handoffs to paralegals or junior associates managing routine filings.",
  },
  {
    number: "03",
    title: "Flat-Fee Options Available",
    body: "Where appropriate, the firm offers flat-fee arrangements so clients know their costs upfront. Billing surprises help nobody.",
  },
  {
    number: "04",
    title: "Chicago-Specific Knowledge",
    body: "Twenty-six years in Cook County courts means a network of relationships — clerks, judges, opposing counsel — that affects how cases move.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#1C1C1E] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Why Hartwell
            </span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl text-white mb-6 leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            The Difference Is in the Details
          </motion.h2>
          <GoldLineDivider className="max-w-md mx-auto" />
        </div>

        {/* Scales animation */}
        <div className="mb-20">
          <ScalesAnimation />
        </div>

        {/* Differentiators */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {differentiators.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="border-l-2 border-[#C9A84C]/30 pl-8"
            >
              <div
                className="text-[#C9A84C]/40 text-5xl mb-4 leading-none"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {item.number}
              </div>
              <h3
                className="text-xl text-white mb-3 leading-tight"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {item.title}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                {item.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
