"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GoldLineDivider from "@/components/animations/GoldLineDivider";

const attorneys = [
  {
    name: "Jonathan R. Hartwell",
    title: "Founding Partner",
    areas: "Criminal Defense · Corporate",
    credentials: "JD, Northwestern Pritzker · Former Cook County Prosecutor",
    slug: "jonathan-hartwell",
    initials: "JH",
  },
  {
    name: "Sarah Chen",
    title: "Partner",
    areas: "Family Law",
    credentials: "JD, University of Chicago · Certified Family Mediator",
    slug: "sarah-chen",
    initials: "SC",
  },
  {
    name: "Marcus Williams",
    title: "Associate",
    areas: "Corporate Law",
    credentials: "JD, DePaul University · LLM, Business Law",
    slug: "marcus-williams",
    initials: "MW",
  },
  {
    name: "Elena Vasquez",
    title: "Associate",
    areas: "Personal Injury",
    credentials: "JD, Loyola Chicago · Board Certified Civil Trial",
    slug: "elena-vasquez",
    initials: "EV",
  },
];

export default function TeamSection() {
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
              The Attorneys
            </span>
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl lg:text-6xl text-[#1C1C1E] leading-tight"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              People Who Win Cases
            </motion.h2>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href="/attorneys"
                className="text-sm text-[#C9A84C] hover:text-[#A8892E] transition-colors border-b border-[#C9A84C]/40 pb-0.5"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                View all attorney profiles →
              </Link>
            </motion.div>
          </div>

          <GoldLineDivider className="mt-10" />
        </div>

        {/* Attorney cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {attorneys.map((attorney, i) => (
            <motion.div
              key={attorney.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={`/attorneys/${attorney.slug}`} className="block group">
                <div className="relative overflow-hidden border border-[#1C1C1E]/10 group-hover:border-[#C9A84C]/50 transition-all duration-300">
                  {/* Avatar placeholder */}
                  <div className="aspect-[3/4] bg-[#1C1C1E] flex items-center justify-center relative overflow-hidden">
                    {/* Subtle pattern bg */}
                    <div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 20px)",
                      }}
                    />
                    <div
                      className="text-5xl text-[#C9A84C]/80 z-10"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {attorney.initials}
                    </div>

                    {/* Gold border on hover */}
                    <div className="absolute inset-0 border-2 border-[#C9A84C] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Info */}
                  <div className="bg-white p-5">
                    <div
                      className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {attorney.title}
                    </div>
                    <h3
                      className="text-lg text-[#1C1C1E] leading-tight mb-2"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {attorney.name}
                    </h3>
                    <div className="text-xs text-[#1C1C1E]/50 mb-3" style={{ fontFamily: "var(--font-inter)" }}>
                      {attorney.areas}
                    </div>
                    <div className="text-[10px] text-[#1C1C1E]/40 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                      {attorney.credentials}
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
