"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import GoldLineDivider from "@/components/animations/GoldLineDivider";
import { Phone, Mail, MapPin, Clock, CheckCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Enter a valid email address"),
  phone: z.string().min(10, "Enter a valid phone number"),
  practice_area: z.string().optional(),
  description: z.string().optional(),
  preferred_time: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

const practiceAreas = [
  "Corporate Law",
  "Criminal Defense",
  "Family Law",
  "Real Estate Law",
  "Personal Injury",
  "Not sure — need guidance",
];

const preferredTimes = [
  "Morning (8AM–12PM)",
  "Afternoon (12PM–4PM)",
  "Evening (4PM–7PM)",
  "Saturday (9AM–2PM)",
];

export default function ContactContent() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  async function onSubmit(data: FormData) {
    setSubmitting(true);
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error);
      setSubmitted(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Submission failed. Please try again or call us directly.");
    } finally {
      setSubmitting(false);
    }
  }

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
              Get in Touch
            </span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-7xl text-white leading-tight"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Your First Consultation<br />
            <span className="text-[#C9A84C]">Is Free</span>
          </motion.h1>
        </div>
      </section>

      {/* Form + Info */}
      <section className="bg-[#FAF8F4] py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              {submitted ? (
                <div className="flex flex-col items-start gap-6 py-12">
                  <CheckCircle size={48} className="text-[#C9A84C]" />
                  <h2
                    className="text-4xl text-[#1C1C1E] leading-tight"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Request Received
                  </h2>
                  <GoldLineDivider className="w-24" />
                  <p className="text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                    An attorney from Hartwell & Associates will contact you within one business day to confirm your consultation and answer any preliminary questions. If your matter is urgent, call us directly at (312) 555-0187.
                  </p>
                </div>
              ) : (
                <>
                  <h2
                    className="text-3xl text-[#1C1C1E] mb-2"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    Schedule a Consultation
                  </h2>
                  <p className="text-sm text-[#1C1C1E]/50 mb-8" style={{ fontFamily: "var(--font-inter)" }}>
                    Fill out the form below. All fields marked with * are required.
                  </p>
                  <GoldLineDivider className="mb-8" />

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                    {/* Name */}
                    <div>
                      <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Full Name *
                      </label>
                      <input
                        {...register("name")}
                        className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors"
                        placeholder="Jonathan Smith"
                        style={{ fontFamily: "var(--font-inter)" }}
                      />
                      {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    {/* Email + Phone */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                          Email *
                        </label>
                        <input
                          {...register("email")}
                          type="email"
                          className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors"
                          placeholder="you@example.com"
                          style={{ fontFamily: "var(--font-inter)" }}
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                      </div>
                      <div>
                        <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                          Phone *
                        </label>
                        <input
                          {...register("phone")}
                          type="tel"
                          className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors"
                          placeholder="(312) 555-0000"
                          style={{ fontFamily: "var(--font-inter)" }}
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>

                    {/* Practice area */}
                    <div>
                      <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Practice Area
                      </label>
                      <select
                        {...register("practice_area")}
                        className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        <option value="">Select a practice area</option>
                        {practiceAreas.map((a) => (
                          <option key={a} value={a}>{a}</option>
                        ))}
                      </select>
                    </div>

                    {/* Description */}
                    <div>
                      <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Brief Description
                      </label>
                      <textarea
                        {...register("description")}
                        rows={4}
                        className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors resize-none"
                        placeholder="Briefly describe your legal matter. This helps us prepare for our conversation."
                        style={{ fontFamily: "var(--font-inter)" }}
                      />
                    </div>

                    {/* Preferred time */}
                    <div>
                      <label className="block text-xs text-[#1C1C1E]/60 tracking-wider uppercase mb-2" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Preferred Contact Time
                      </label>
                      <select
                        {...register("preferred_time")}
                        className="w-full border border-[#1C1C1E]/15 bg-white px-4 py-3 text-sm text-[#1C1C1E] focus:outline-none focus:border-[#C9A84C] transition-colors"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        <option value="">No preference</option>
                        {preferredTimes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>

                    {error && (
                      <p className="text-red-500 text-sm" style={{ fontFamily: "var(--font-inter)" }}>{error}</p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-[#C9A84C] text-[#1C1C1E] py-4 text-sm font-semibold tracking-wide hover:bg-[#E8C97A] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                      style={{ fontFamily: "var(--font-inter)" }}
                    >
                      {submitting ? "Submitting..." : "Submit Consultation Request"}
                    </button>

                    <p className="text-xs text-[#1C1C1E]/35 text-center" style={{ fontFamily: "var(--font-inter)" }}>
                      Submitting this form does not create an attorney-client relationship.
                    </p>
                  </form>
                </>
              )}
            </motion.div>

            {/* Contact info + map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.5 }}
              className="space-y-10"
            >
              <div>
                <h2
                  className="text-3xl text-[#1C1C1E] mb-6"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  Office Information
                </h2>
                <GoldLineDivider className="mb-8" />

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <MapPin size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Address
                      </div>
                      <p className="text-sm text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        233 S. Wacker Drive, Suite 4400<br />
                        Chicago, IL 60606
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Phone
                      </div>
                      <a href="tel:3125550187" className="text-sm text-[#1C1C1E]/65 hover:text-[#C9A84C] transition-colors" style={{ fontFamily: "var(--font-inter)" }}>
                        (312) 555-0187
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Email
                      </div>
                      <a href="mailto:contact@hartwelllaw.com" className="text-sm text-[#1C1C1E]/65 hover:text-[#C9A84C] transition-colors" style={{ fontFamily: "var(--font-inter)" }}>
                        contact@hartwelllaw.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Clock size={18} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                    <div>
                      <div className="text-[10px] text-[#C9A84C] tracking-[0.25em] uppercase mb-1" style={{ fontFamily: "var(--font-jetbrains)" }}>
                        Office Hours
                      </div>
                      <div className="text-sm text-[#1C1C1E]/65 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        <div>Monday–Friday: 8:00AM–7:00PM</div>
                        <div>Saturday: 9:00AM–2:00PM</div>
                        <div>Sunday: Closed</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="w-full h-64 bg-[#1C1C1E] overflow-hidden relative">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2971.7374965866565!2d-87.63884842394578!3d41.87890097124481!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2c91c54f95bf%3A0x6d5de79a9cd6daf2!2s233%20S%20Wacker%20Dr%2C%20Chicago%2C%20IL%2060606!5e0!3m2!1sen!2sus!4v1699999999999!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(100%) invert(90%)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hartwell & Associates Office Location"
                />
              </div>

              {/* What to expect */}
              <div className="bg-[#1C1C1E] p-8">
                <h3
                  className="text-2xl text-white mb-4"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  What Happens After You Submit
                </h3>
                <GoldLineDivider className="mb-6" />
                <ol className="space-y-4">
                  {[
                    "A staff member will confirm your submission within two hours during business hours.",
                    "An attorney will review your description before calling — they will be prepared, not starting from scratch.",
                    "The consultation itself typically runs 30–45 minutes. Bring any documents you have.",
                    "After the consultation, you'll receive a written summary of the key points discussed.",
                  ].map((step, i) => (
                    <li key={i} className="flex gap-4">
                      <span
                        className="text-[#C9A84C] text-2xl leading-none flex-shrink-0 mt-0.5"
                        style={{ fontFamily: "var(--font-cormorant)" }}
                      >
                        {i + 1}
                      </span>
                      <p className="text-sm text-white/55 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
