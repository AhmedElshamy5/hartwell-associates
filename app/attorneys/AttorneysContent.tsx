"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GoldLineDivider from "@/components/animations/GoldLineDivider";

const attorneys = [
  {
    slug: "jonathan-hartwell",
    name: "Jonathan R. Hartwell",
    title: "Founding Partner",
    jd: "Northwestern Pritzker School of Law, JD 1994",
    focus: "Criminal Defense · Real Estate Law",
    bar: "Illinois State Bar · U.S. District Court, N.D. Illinois · 7th Circuit Court of Appeals",
    bio: "Hartwell spent eight years as a Cook County Assistant State's Attorney before opening his own practice in 1998. In those eight years, he tried over 80 jury trials. Since founding the firm, he has represented clients in over 150 trials. His practice focuses on criminal defense — from misdemeanor charges to federal white-collar cases — and complex real estate matters.",
    notable: ["State v. Martinez — felony acquittal, Cook County 2019", "U.S. v. Reynolds — federal fraud acquittal, N.D. Illinois 2021", "$47M commercial real estate transaction, 2022"],
    initials: "JH",
  },
  {
    slug: "sarah-chen",
    name: "Sarah Chen",
    title: "Partner, Family Law",
    jd: "University of Chicago Law School, JD 2002",
    focus: "Family Law · Domestic Relations",
    bar: "Illinois State Bar · Certified Family Mediator · Collaborative Law trained",
    bio: "Chen joined Hartwell & Associates in 2008 after six years in family law, bringing mediation and collaborative practice credentials that allow her to resolve disputes without litigation where possible. When litigation is necessary, she prepares with the same rigor she brings to courtroom work. She has handled over 400 family law matters across divorce, custody, and adoption proceedings.",
    notable: ["Complex divorce — $8M estate division, 2020", "Multi-state custody resolution — Illinois and Wisconsin courts, 2022", "International adoption proceedings — 12 completed cases"],
    initials: "SC",
  },
  {
    slug: "marcus-williams",
    name: "Marcus Williams",
    title: "Associate, Corporate Law",
    jd: "DePaul University College of Law, JD 2010; LLM Business Law 2011",
    focus: "Corporate Law · Business Transactions",
    bar: "Illinois State Bar · U.S. District Court, N.D. Illinois",
    bio: "Williams joined the firm in 2017 after six years at a boutique transactional firm in Chicago's Fulton Market district. He advises businesses ranging from early-stage startups to $50M revenue companies on formation, governance, contracts, and M&A. Over 40 Chicago-area businesses have him on retainer for ongoing corporate counsel.",
    notable: ["$23M technology company acquisition, 2023", "Series A documentation for Chicago fintech startup, 2022", "Multi-party shareholder dispute resolution — 4 parties, 2021"],
    initials: "MW",
  },
  {
    slug: "elena-vasquez",
    name: "Elena Vasquez",
    title: "Associate, Personal Injury",
    jd: "Loyola University Chicago School of Law, JD 2009",
    focus: "Personal Injury · Wrongful Death",
    bar: "Illinois State Bar · Board Certified, Civil Trial Advocacy · American Board of Trial Advocates",
    bio: "Vasquez spent five years at a national personal injury firm before joining Hartwell in 2013. Since then, she has recovered over $85 million in settlements and verdicts for injured clients across auto accidents, construction injuries, medical malpractice, and wrongful death cases. She is board certified in civil trial advocacy, a credential held by fewer than 2% of Illinois attorneys.",
    notable: ["$12M construction injury verdict, Cook County 2014", "$8.5M auto accident settlement, 2019", "$6.2M medical malpractice verdict, 2022"],
    initials: "EV",
  },
];

export default function AttorneysContent() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1C1C1E] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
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
              The Team
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl text-white leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Four Attorneys.<br />
            <span className="text-[#C9A84C]">One Standard.</span>
          </motion.h1>
        </div>
      </section>

      {/* Attorney list */}
      <section className="bg-[#FAF8F4] py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 space-y-0">
          {attorneys.map((a, i) => (
            <motion.div
              key={a.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="py-16 border-b border-[#1C1C1E]/10 last:border-0"
            >
              <div className="grid lg:grid-cols-12 gap-12 items-start">
                {/* Avatar */}
                <div className="lg:col-span-3">
                  <div className="aspect-[3/4] bg-[#1C1C1E] flex items-center justify-center relative overflow-hidden max-w-[220px]">
                    <div
                      className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: "repeating-linear-gradient(45deg, #C9A84C 0px, #C9A84C 1px, transparent 1px, transparent 20px)",
                      }}
                    />
                    <span
                      className="text-6xl text-[#C9A84C]/80 z-10"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {a.initials}
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-9">
                  <div
                    className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-2"
                    style={{ fontFamily: "var(--font-jetbrains)" }}
                  >
                    {a.title}
                  </div>
                  <h2
                    className="text-4xl text-[#1C1C1E] mb-2 leading-tight"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {a.name}
                  </h2>
                  <p className="text-sm text-[#1C1C1E]/40 mb-6" style={{ fontFamily: "var(--font-inter)" }}>
                    {a.focus}
                  </p>

                  <GoldLineDivider className="mb-6" />

                  <p className="text-sm text-[#1C1C1E]/65 leading-relaxed mb-8 max-w-2xl" style={{ fontFamily: "var(--font-inter)" }}>
                    {a.bio}
                  </p>

                  <div className="grid md:grid-cols-3 gap-6 mb-8">
                    <div>
                      <h4 className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-3" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Education
                      </h4>
                      <p className="text-xs text-[#1C1C1E]/55 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        {a.jd}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-3" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Bar Admissions
                      </h4>
                      <p className="text-xs text-[#1C1C1E]/55 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        {a.bar}
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-3" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Notable Matters
                      </h4>
                      <ul className="space-y-1">
                        {a.notable.map((n, j) => (
                          <li key={j} className="text-xs text-[#1C1C1E]/55 flex items-start gap-1.5" style={{ fontFamily: "var(--font-inter)" }}>
                            <span className="text-[#C9A84C]">—</span>
                            {n}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href={`/attorneys/${a.slug}`}
                    className="inline-flex items-center gap-2 text-sm text-[#C9A84C] hover:text-[#A8892E] transition-colors border-b border-[#C9A84C]/40 pb-0.5"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    Full profile →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
}
