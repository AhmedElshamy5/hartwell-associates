"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import CourtroomParallax from "@/components/animations/CourtroomParallax";

export default function CTASection() {
  return (
    <section className="relative bg-[#1C1C1E] py-28 lg:py-36 overflow-hidden">
      <CourtroomParallax />

      {/* Gold gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#C9A84C]/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex items-center justify-center gap-4 mb-8"
        >
          <div className="h-px w-12 bg-[#C9A84C]" />
          <span
            className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            Start Here
          </span>
          <div className="h-px w-12 bg-[#C9A84C]" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-4xl lg:text-7xl text-white leading-tight mb-8"
          style={{ fontFamily: "var(--font-cormorant)" }}
        >
          Your First Consultation Is Free
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white/50 text-base leading-relaxed mb-12 max-w-xl mx-auto"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          Bring your documents. Ask every question you have. We'll give you a straight assessment of where you stand — no pressure, no obligation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C9A84C] text-[#1C1C1E] px-10 py-4 text-sm font-semibold tracking-wide hover:bg-[#E8C97A] transition-colors duration-200"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Schedule Now
          </Link>
          <a
            href="tel:3125550187"
            className="inline-flex items-center gap-2 border border-[#C9A84C]/40 text-white px-8 py-4 text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-200"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            (312) 555-0187
          </a>
        </motion.div>

        {/* Hours note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-xs text-white/30 tracking-wide"
          style={{ fontFamily: "var(--font-jetbrains)" }}
        >
          Mon–Fri 8AM–7PM · Sat 9AM–2PM · Chicago, IL
        </motion.p>
      </div>
    </section>
  );
}
