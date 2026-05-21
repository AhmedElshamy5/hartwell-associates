"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GoldLineDivider from "@/components/animations/GoldLineDivider";
import { ChevronLeft } from "lucide-react";

interface Attorney {
  name: string;
  title: string;
  jd: string;
  focus: string;
  bar: string;
  bio: string[];
  notable: string[];
  initials: string;
  publications?: string[];
}

export default function AttorneyProfile({ attorney, slug }: { attorney: Attorney; slug: string }) {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1C1C1E] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8"
          >
            <Link
              href="/attorneys"
              className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-[#C9A84C] transition-colors"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <ChevronLeft size={14} />
              All Attorneys
            </Link>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-4 mb-6"
              >
                <div className="h-px w-12 bg-[#C9A84C]" />
                <span
                  className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {attorney.title}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl lg:text-7xl text-white leading-tight mb-4"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                {attorney.name}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white/40 text-lg"
                style={{ fontFamily: "var(--font-inter)" }}
              >
                {attorney.focus}
              </motion.p>
            </div>

            {/* Avatar */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-4"
            >
              <div className="w-48 h-64 lg:w-full lg:h-80 bg-[#2A2A2C] flex items-center justify-center relative overflow-hidden ml-auto max-w-[240px]">
                <div
                  className="absolute inset-0 opacity-15"
                  style={{
                    backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 20px)",
                  }}
                />
                <span
                  className="text-8xl text-[#C9A84C]/70 z-10"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {attorney.initials}
                </span>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#C9A84C]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="bg-[#FAF8F4] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-3 gap-16">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-10">
              <div>
                <h3
                  className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  Education
                </h3>
                <GoldLineDivider className="mb-4" />
                <p className="text-sm text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  {attorney.jd}
                </p>
              </div>

              <div>
                <h3
                  className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  Bar Admissions
                </h3>
                <GoldLineDivider className="mb-4" />
                <p className="text-sm text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  {attorney.bar}
                </p>
              </div>

              {attorney.publications && (
                <div>
                  <h3
                    className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    Publications
                  </h3>
                  <GoldLineDivider className="mb-4" />
                  <ul className="space-y-3">
                    {attorney.publications.map((p, i) => (
                      <li key={i} className="text-sm text-[#1C1C1E]/55 leading-relaxed flex items-start gap-2" style={{ fontFamily: "var(--font-inter)" }}>
                        <span className="text-[#C9A84C] flex-shrink-0">—</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <Link
                  href="/contact"
                  className="block w-full bg-[#C9A84C] text-[#1C1C1E] px-6 py-4 text-center text-sm font-semibold tracking-wide hover:bg-[#E8C97A] transition-colors"
                  style={{ fontFamily: "var(--font-inter)" }}
                >
                  Schedule Consultation
                </Link>
              </div>
            </div>

            {/* Bio */}
            <div className="lg:col-span-2 space-y-12">
              {/* Bio paragraphs */}
              <div>
                <h2
                  className="text-3xl text-[#1C1C1E] mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Biography
                </h2>
                <GoldLineDivider className="mb-6" />
                <div className="space-y-5">
                  {attorney.bio.map((para, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="text-[#1C1C1E]/65 leading-relaxed"
                      style={{ fontFamily: "var(--font-inter)", fontSize: "0.9375rem" }}
                    >
                      {para}
                    </motion.p>
                  ))}
                </div>
              </div>

              {/* Notable matters */}
              <div>
                <h2
                  className="text-3xl text-[#1C1C1E] mb-6 leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Notable Matters
                </h2>
                <GoldLineDivider className="mb-6" />
                <ul className="space-y-4">
                  {attorney.notable.map((matter, i) => (
                    <motion.li
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-4 border-l-2 border-[#C9A84C]/30 pl-5 py-1"
                    >
                      <p className="text-sm text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        {matter}
                      </p>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
