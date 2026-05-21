"use client";

import { motion } from "framer-motion";

const recognitions = [
  { label: "Super Lawyers", year: "2024", tag: "Illinois" },
  { label: "Best Law Firms", year: "2024", tag: "Chicago Tribune" },
  { label: "AV Preeminent", year: "", tag: "Martindale-Hubbell" },
  { label: "Top 100 Trial Lawyers", year: "", tag: "National Trial Lawyers" },
  { label: "10 Best Attorneys", year: "2023–24", tag: "American Institute" },
];

export default function TrustBar() {
  return (
    <section className="bg-[#FAF8F4] border-b border-[#C9A84C]/15 py-6">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-16">
          {recognitions.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex flex-col items-center text-center"
            >
              <div
                className="text-[#1C1C1E] text-sm font-medium"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {item.label} {item.year && <span className="text-[#C9A84C]">{item.year}</span>}
              </div>
              <div
                className="text-[10px] text-[#1C1C1E]/40 tracking-[0.2em] uppercase"
                style={{ fontFamily: "var(--font-jetbrains)" }}
              >
                {item.tag}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
