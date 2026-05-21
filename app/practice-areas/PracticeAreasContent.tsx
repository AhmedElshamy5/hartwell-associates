"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GoldLineDivider from "@/components/animations/GoldLineDivider";
import CourtroomParallax from "@/components/animations/CourtroomParallax";
import { Briefcase, Shield, Heart, Building2, Scale, ChevronRight } from "lucide-react";

const areas = [
  {
    id: "corporate",
    icon: <Briefcase size={32} />,
    title: "Corporate Law",
    subtitle: "Business formation, contracts, compliance, and disputes",
    lead: "Marcus Williams leads the corporate practice. The work ranges from day-one LLC formation documents to complex merger agreements for mid-market companies.",
    whatItCovers: [
      "Business entity formation (LLCs, corporations, partnerships)",
      "Contract drafting, review, and negotiation",
      "Mergers, acquisitions, and divestitures",
      "Corporate governance and shareholder disputes",
      "Employment agreements and non-compete enforcement",
      "Regulatory compliance and risk management",
    ],
    whoItsFor: "Startup founders signing their first agreements. CFOs navigating acquisitions. Business owners dealing with a partner dispute. If your problem involves a contract or a business structure, this is where it starts.",
    whatToExpect: "Initial consultation covers the scope of the matter, applicable law, likely timeline, and fee structure. For most transactional work, flat-fee arrangements are available.",
    attorney: "Marcus Williams",
    attorneySlug: "marcus-williams",
  },
  {
    id: "criminal",
    icon: <Shield size={32} />,
    title: "Criminal Defense",
    subtitle: "Felonies, misdemeanors, DUI, and white-collar crime",
    lead: "Jonathan Hartwell spent eight years prosecuting cases in Cook County before switching sides. He has tried over 150 jury trials in Illinois courts.",
    whatItCovers: [
      "Felony and misdemeanor defense",
      "DUI / DWI representation",
      "Drug charges and trafficking",
      "White-collar crime (fraud, embezzlement, insider trading)",
      "Domestic violence charges",
      "Appeals and post-conviction relief",
    ],
    whoItsFor: "Anyone facing criminal charges deserves representation that matches the stakes. Hartwell's clients include first-time defendants, executives facing federal charges, and individuals fighting wrongful accusations.",
    whatToExpect: "Hartwell reviews the charging documents, police reports, and any available evidence before the first consultation. He doesn't give generalized advice — he gives you an honest assessment of your specific situation.",
    attorney: "Jonathan R. Hartwell",
    attorneySlug: "jonathan-hartwell",
  },
  {
    id: "family",
    icon: <Heart size={32} />,
    title: "Family Law",
    subtitle: "Divorce, custody, adoption, and prenuptial agreements",
    lead: "Sarah Chen has handled over 400 family law matters in Illinois. She is a certified family mediator and trained collaborative law attorney.",
    whatItCovers: [
      "Divorce proceedings (contested and uncontested)",
      "Child custody and parenting plans",
      "Child support and spousal maintenance",
      "Adoption proceedings",
      "Prenuptial and postnuptial agreements",
      "Domestic violence protective orders",
    ],
    whoItsFor: "Family law matters don't benefit from aggression for its own sake. Chen's approach is outcome-focused — she aims for durable agreements that hold up over years, not courtroom wins that create new problems.",
    whatToExpect: "The first consultation is a fact-gathering session. Chen listens before she advises. Most clients leave with a clear picture of their options, likely timelines, and what realistic outcomes look like.",
    attorney: "Sarah Chen",
    attorneySlug: "sarah-chen",
  },
  {
    id: "real-estate",
    icon: <Building2 size={32} />,
    title: "Real Estate Law",
    subtitle: "Transactions, disputes, and commercial closings",
    lead: "The firm has handled over $2 billion in real estate transactions across Illinois, covering everything from single-family residential closings to large commercial developments.",
    whatItCovers: [
      "Residential and commercial purchase and sale transactions",
      "Title review and clearing",
      "Lease drafting and commercial lease disputes",
      "Zoning and land use matters",
      "Real estate litigation",
      "1031 exchanges and tax planning support",
    ],
    whoItsFor: "First-time homebuyers navigating closing documents. Commercial landlords with problematic tenants. Developers with zoning complications. The firm handles all scales.",
    whatToExpect: "Real estate transactions are time-sensitive. The firm's standard turnaround on title review is 48 hours. Closing preparation documents are reviewed in detail, not rubber-stamped.",
    attorney: "Jonathan R. Hartwell",
    attorneySlug: "jonathan-hartwell",
  },
  {
    id: "personal-injury",
    icon: <Scale size={32} />,
    title: "Personal Injury",
    subtitle: "Auto accidents, slip-and-fall, and medical malpractice",
    lead: "Elena Vasquez has recovered over $85 million in settlements and verdicts for injured clients. She is board certified in civil trial advocacy.",
    whatItCovers: [
      "Auto and truck accident claims",
      "Slip, trip, and fall injuries",
      "Medical malpractice",
      "Wrongful death",
      "Premises liability",
      "Product liability",
    ],
    whoItsFor: "If you were injured through someone else's negligence and need to understand your options, Vasquez will give you a straight assessment — including cases she doesn't think are worth pursuing.",
    whatToExpect: "The firm takes personal injury cases on contingency — no fee unless you recover. The initial consultation is free. Vasquez reviews the facts and tells you what she thinks the case is worth and what the litigation path looks like.",
    attorney: "Elena Vasquez",
    attorneySlug: "elena-vasquez",
  },
];

export default function PracticeAreasContent() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-[#1C1C1E] pt-32 pb-20 overflow-hidden">
        <CourtroomParallax />
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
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
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-5xl lg:text-7xl text-white leading-tight mb-8 max-w-3xl"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Five Practice Areas. One Standard.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/50 text-lg max-w-xl leading-relaxed"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            Every case at Hartwell & Associates gets the same level of preparation regardless of practice area. What changes is the attorney leading it.
          </motion.p>
        </div>
      </section>

      {/* Practice areas */}
      <section className="bg-[#FAF8F4] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="space-y-0">
            {areas.map((area, i) => (
              <motion.div
                key={area.id}
                id={area.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6 }}
                className="py-16 border-b border-[#1C1C1E]/10 last:border-0"
              >
                <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
                  {/* Left */}
                  <div className="lg:col-span-4">
                    <div className="text-[#C9A84C] mb-4">{area.icon}</div>
                    <h2
                      className="text-4xl text-[#1C1C1E] mb-2 leading-tight"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {area.title}
                    </h2>
                    <p className="text-[#1C1C1E]/50 text-sm mb-6" style={{ fontFamily: "var(--font-inter)" }}>
                      {area.subtitle}
                    </p>
                    <GoldLineDivider className="mb-6" />
                    <p className="text-[#1C1C1E]/70 text-sm leading-relaxed mb-6" style={{ fontFamily: "var(--font-inter)" }}>
                      {area.lead}
                    </p>
                    <Link
                      href={`/attorneys/${area.attorneySlug}`}
                      className="inline-flex items-center gap-2 text-sm text-[#C9A84C] hover:text-[#A8892E] transition-colors"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      Meet {area.attorney}
                      <ChevronRight size={14} />
                    </Link>
                  </div>

                  {/* Right */}
                  <div className="lg:col-span-8 grid md:grid-cols-3 gap-8">
                    {/* What it covers */}
                    <div className="md:col-span-1">
                      <h3
                        className="text-xs text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                        style={{ fontFamily: "var(--font-jetbrains)" }}
                      >
                        What it covers
                      </h3>
                      <ul className="space-y-3">
                        {area.whatItCovers.map((item, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm text-[#1C1C1E]/60" style={{ fontFamily: "var(--font-inter)" }}>
                            <span className="text-[#C9A84C] mt-0.5 flex-shrink-0">—</span>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Who it's for + what to expect */}
                    <div className="md:col-span-2 space-y-8">
                      <div>
                        <h3
                          className="text-xs text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                          style={{ fontFamily: "var(--font-jetbrains)" }}
                        >
                          Who it's for
                        </h3>
                        <p className="text-sm text-[#1C1C1E]/60 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                          {area.whoItsFor}
                        </p>
                      </div>
                      <div>
                        <h3
                          className="text-xs text-[#C9A84C] tracking-[0.25em] uppercase mb-4"
                          style={{ fontFamily: "var(--font-jetbrains)" }}
                        >
                          What to expect
                        </h3>
                        <p className="text-sm text-[#1C1C1E]/60 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                          {area.whatToExpect}
                        </p>
                      </div>
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-[#1C1C1E] text-white px-6 py-3 text-sm tracking-wide hover:bg-[#C9A84C] hover:text-[#1C1C1E] transition-all duration-200"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        Schedule a Consultation
                        <ChevronRight size={14} />
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
