"use client";

import { motion } from "framer-motion";
import { Counter } from "@/components/animations/CounterAnimation";

export default function StatsSection() {
  return (
    <section className="bg-[#FAF8F4] py-20 lg:py-28 border-y border-[#C9A84C]/15">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span
            className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            By the Numbers
          </span>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
          >
            <Counter
              target={500}
              suffix="+"
              label="Cases Won"
              sublabel="Cook County & Beyond"
              dark={true}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Counter
              target={20}
              label="Years of Practice"
              sublabel="Established 1998"
              dark={true}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Counter
              target={98}
              suffix="%"
              label="Client Satisfaction"
              sublabel="Post-Case Surveys"
              dark={true}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Counter
              target={85}
              prefix="$"
              suffix="M+"
              label="Recovered for Clients"
              sublabel="Personal Injury"
              dark={true}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
