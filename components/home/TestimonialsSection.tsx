"use client";

import { motion } from "framer-motion";
import GoldLineDivider from "@/components/animations/GoldLineDivider";

const testimonials = [
  {
    quote: "We brought Hartwell in for a contract dispute that had been dragging for eight months. They resolved it in six weeks. No drama, no theatrics — just results.",
    attribution: "CEO, Chicago-area Manufacturing Firm",
    area: "Corporate Law",
  },
  {
    quote: "Going through a divorce is brutal. Sarah Chen didn't pretend otherwise — she was direct about what to expect and fought hard where it mattered. My kids and I are in a stable situation now.",
    attribution: "Family Law Client",
    area: "Family Law",
  },
  {
    quote: "I was charged with something I didn't do. Jonathan Hartwell dismantled the prosecution's case piece by piece. Charges were dropped. I owe him my career.",
    attribution: "Former Defendant, Criminal Case",
    area: "Criminal Defense",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-[#1C1C1E] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-6"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Client Accounts
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-5xl text-white leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            What Clients Say
          </motion.h2>

          <GoldLineDivider className="mt-10 max-w-md" />
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="border border-[#C9A84C]/15 p-8 relative"
            >
              {/* Quote mark */}
              <div
                className="text-7xl text-[#C9A84C]/20 leading-none mb-4 -mt-2"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                "
              </div>
              <blockquote
                className="text-white/70 text-sm leading-relaxed mb-6 italic"
                style={{ fontFamily: "var(--font-cormorant)", fontSize: "1.05rem" }}
              >
                {t.quote}
              </blockquote>
              <div className="pt-6 border-t border-[#C9A84C]/15">
                <div
                  className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  {t.area}
                </div>
                <div className="text-sm text-white/40" style={{ fontFamily: "var(--font-inter)" }}>
                  — {t.attribution}
                </div>
              </div>

              {/* Corner */}
              <div className="absolute bottom-0 right-0 w-6 h-6">
                <div className="absolute bottom-0 right-0 w-full h-px bg-[#C9A84C]/30" />
                <div className="absolute bottom-0 right-0 w-px h-full bg-[#C9A84C]/30" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
