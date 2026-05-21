"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { href: "/practice-areas", label: "Practice Areas" },
  { href: "/about", label: "About" },
  { href: "/attorneys", label: "Attorneys" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        animate={{
          backgroundColor: scrolled ? "#1C1C1E" : "transparent",
          borderBottomColor: scrolled ? "#C9A84C" : "transparent",
          borderBottomWidth: scrolled ? "1px" : "0px",
        }}
        style={{ borderBottomStyle: "solid" }}
      >
        <nav className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col leading-none group">
            <span
              className="text-xl lg:text-2xl text-white tracking-wide"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Hartwell <span className="text-[#C9A84C]">&</span> Associates
            </span>
            <span
              className="text-[10px] text-[#C9A84C] tracking-[0.3em] uppercase mt-0.5"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Attorneys at Law
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href} label={link.label} />
            ))}
            <Link
              href="/contact"
              className="flex items-center gap-2 bg-[#C9A84C] text-[#1C1C1E] px-5 py-2.5 text-sm font-medium tracking-wide hover:bg-[#E8C97A] transition-colors duration-200"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              <Phone size={14} />
              <span>(312) 555-0187</span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
            aria-label="Toggle navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#1C1C1E] flex flex-col pt-24 px-8"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-3xl text-white hover:text-[#C9A84C] transition-colors"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-8 pt-8 border-t border-[#C9A84C]/20">
                <a
                  href="tel:3125550187"
                  className="flex items-center gap-3 text-[#C9A84C]"
                >
                  <Phone size={18} />
                  <span className="text-xl" style={{ fontFamily: "var(--font-cormorant)" }}>
                    (312) 555-0187
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="relative group text-white/90 hover:text-white text-sm tracking-wide transition-colors duration-200" style={{ fontFamily: "var(--font-inter)" }}>
      {label}
      <span className="absolute -bottom-0.5 left-0 h-px bg-[#C9A84C] w-0 group-hover:w-full transition-all duration-300" />
    </Link>
  );
}
