"use client";

import { motion } from "framer-motion";
import TypewriterText from "@/components/animations/TypewriterText";
import GoldLineDivider from "@/components/animations/GoldLineDivider";
import { Scale, Shield, BookOpen } from "lucide-react";

const milestones = [
  { year: "1998", event: "Jonathan Hartwell opens a solo practice on W. Randolph Street after leaving the Cook County State's Attorney's Office." },
  { year: "2003", event: "The firm moves to the Loop and hires its first associate. Criminal defense and real estate become the two primary focuses." },
  { year: "2008", event: "Sarah Chen joins as a family law attorney, bringing mediation credentials and expanding the firm's civil practice." },
  { year: "2013", event: "Elena Vasquez joins after five years at a national personal injury firm. Her first year at Hartwell, she secures a $12M verdict for a construction injury client." },
  { year: "2017", event: "Marcus Williams joins, establishing a dedicated corporate practice. The firm now represents over 40 Chicago-area businesses." },
  { year: "2024", event: "Hartwell & Associates is rated AV Preeminent by Martindale-Hubbell for the ninth consecutive year." },
];

const values = [
  {
    icon: <Scale size={28} />,
    title: "Straight Talk",
    body: "Clients deserve honest assessments, not optimistic predictions designed to keep them engaged. Hartwell attorneys tell clients what they need to hear.",
  },
  {
    icon: <Shield size={28} />,
    title: "Preparation Over Improvisation",
    body: "Every deposition, hearing, and trial is prepared as if it will go to the wire. The cases that settle favorably do so because the other side knows you're ready.",
  },
  {
    icon: <BookOpen size={28} />,
    title: "Continuity of Counsel",
    body: "The attorney you hire is the attorney who handles your case. No surprise handoffs to junior staff when things get complicated.",
  },
];

export default function AboutContent() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1C1C1E] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-4 mb-8"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              The Firm
            </span>
          </motion.div>

          <h1
            className="text-5xl lg:text-7xl text-white leading-tight mb-8"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            <TypewriterText
              text="We don't just practice law. We master it."
              delay={0.5}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/50 text-lg max-w-2xl leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Founded in 1998 by a former prosecutor who wanted to see what the law could do when applied without institutional constraint. Twenty-six years later, the firm handles five practice areas from a single Chicago office, deliberately.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#FAF8F4] py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4 mb-8"
              >
                <div className="h-px w-12 bg-[#C9A84C]" />
                <span
                  className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
                  style={{ fontFamily: "var(--font-jetbrains)" }}
                >
                  The Origin
                </span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl lg:text-5xl text-[#1C1C1E] leading-tight mb-8"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Why Hartwell Started the Firm
              </motion.h2>

              <GoldLineDivider className="mb-8" />

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="space-y-5 text-[#1C1C1E]/65 leading-relaxed"
                style={{ fontFamily: "var(--font-inter)", fontSize: "0.9375rem" }}
              >
                <p>
                  After eight years in the Cook County State's Attorney's Office, Jonathan Hartwell had tried over 80 jury trials. He left in 1998 not out of dissatisfaction but out of a specific conviction: the clients most underserved by the legal system were the ones who had too much to lose to go unrepresented but couldn't access top-tier defense.
                </p>
                <p>
                  He opened a solo practice on W. Randolph Street with three cases and one paralegal. The criminal defense work came immediately — word travels fast when a former prosecutor hangs a shingle. The first year, he won nine of eleven trials.
                </p>
                <p>
                  The firm grew deliberately. Each attorney who joined — Chen in 2008, Vasquez in 2013, Williams in 2017 — brought a specific skill set and shared an aversion to the high-volume, low-attention model that defines most mid-market law firms.
                </p>
                <p>
                  The firm has never advertised on television. It has grown entirely through referrals and the kind of reputation that accumulates over 26 years of work in one courthouse system.
                </p>
              </motion.div>
            </div>

            {/* Credentials sidebar */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-[#1C1C1E] p-8"
            >
              <h3
                className="text-xl text-white mb-6"
                style={{ fontFamily: "var(--font-cormorant)" }}
              >
                Firm Recognitions
              </h3>
              <GoldLineDivider className="mb-6" />
              <ul className="space-y-5">
                {[
                  "AV Preeminent Rating — Martindale-Hubbell (9 consecutive years)",
                  "Super Lawyers — Illinois, 2024",
                  "Best Law Firms — Chicago Tribune, 2024",
                  "Top 100 Trial Lawyers — National Trial Lawyers Association",
                  "10 Best Attorneys — American Institute of Criminal Law Attorneys",
                  "Top Attorneys — Chicago Magazine, 2022–2024",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="text-[#C9A84C] mt-0.5 flex-shrink-0">—</span>
                    <span className="text-white/60 text-sm leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#FAF8F4] py-16 border-t border-[#1C1C1E]/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Core Principles
            </span>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="border border-[#1C1C1E]/10 p-8 hover:border-[#C9A84C]/40 transition-colors duration-300"
              >
                <div className="text-[#C9A84C] mb-5">{v.icon}</div>
                <h3
                  className="text-2xl text-[#1C1C1E] mb-4 leading-tight"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm text-[#1C1C1E]/55 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="bg-[#1C1C1E] py-24">
        <div className="max-w-4xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-12"
          >
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span
              className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Milestones
            </span>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[72px] top-0 bottom-0 w-px bg-[#C9A84C]/20" />

            <div className="space-y-10">
              {milestones.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-8 items-start"
                >
                  <div
                    className="text-[#C9A84C] text-lg w-16 text-right flex-shrink-0 mt-0.5"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {m.year}
                  </div>
                  <div className="w-3 h-3 rounded-full bg-[#C9A84C] flex-shrink-0 mt-1.5 relative z-10" />
                  <p className="text-white/60 text-sm leading-relaxed flex-1" style={{ fontFamily: "var(--font-inter)" }}>
                    {m.event}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
