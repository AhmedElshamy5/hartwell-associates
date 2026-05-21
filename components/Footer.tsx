import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1C1C1E] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <h3
              className="text-2xl text-white mb-1"
              style={{ fontFamily: "var(--font-cormorant)" }}
            >
              Hartwell <span className="text-[#C9A84C]">&</span> Associates
            </h3>
            <p
              className="text-[10px] text-[#C9A84C] tracking-[0.3em] uppercase mb-6"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Established 1998
            </p>
            <p className="text-sm text-white/60 leading-relaxed">
              Twenty-six years of tried and proven legal representation across Cook County courts and beyond.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4
              className="text-sm text-[#C9A84C] tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {[
                "Corporate Law",
                "Criminal Defense",
                "Family Law",
                "Real Estate Law",
                "Personal Injury",
              ].map((area) => (
                <li key={area}>
                  <Link
                    href="/practice-areas"
                    className="text-sm text-white/60 hover:text-[#C9A84C] transition-colors duration-200"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-sm text-[#C9A84C] tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Firm
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About the Firm" },
                { href: "/attorneys", label: "Our Attorneys" },
                { href: "/contact", label: "Contact Us" },
                { href: "/contact", label: "Free Consultation" },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 hover:text-[#C9A84C] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-sm text-[#C9A84C] tracking-[0.2em] uppercase mb-6"
              style={{ fontFamily: "var(--font-jetbrains)" }}
            >
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={14} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                <span className="text-sm text-white/60">
                  233 S. Wacker Drive, Suite 4400<br />
                  Chicago, IL 60606
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={14} className="text-[#C9A84C] flex-shrink-0" />
                <a href="tel:3125550187" className="text-sm text-white/60 hover:text-[#C9A84C] transition-colors">
                  (312) 555-0187
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={14} className="text-[#C9A84C] flex-shrink-0" />
                <a href="mailto:contact@hartwelllaw.com" className="text-sm text-white/60 hover:text-[#C9A84C] transition-colors">
                  contact@hartwelllaw.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={14} className="text-[#C9A84C] mt-0.5 flex-shrink-0" />
                <div className="text-sm text-white/60">
                  <div>Mon–Fri: 8AM–7PM</div>
                  <div>Sat: 9AM–2PM</div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Gold divider */}
        <div className="h-px bg-[#C9A84C]/20 mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <p className="text-xs text-white/40">
            © 2025 Hartwell & Associates. All rights reserved.
          </p>
          <p className="text-xs text-white/30 max-w-xl text-right leading-relaxed">
            This website is for informational purposes only and does not constitute legal advice. No attorney-client relationship is formed by viewing this website or submitting a contact form.
          </p>
        </div>
      </div>
    </footer>
  );
}
