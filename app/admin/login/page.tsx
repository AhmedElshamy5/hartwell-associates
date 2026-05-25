"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (res.ok) {
        router.replace("/admin");
        router.refresh();
        return;
      }
      if (res.status === 429) {
        setError("Too many attempts. Try again in a few minutes.");
      } else {
        setError("Incorrect password.");
      }
    } catch {
      setError("Login failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#1C1C1E] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="flex items-center justify-center gap-3 mb-8">
          <Lock size={20} className="text-[#C9A84C]" />
          <h1
            className="text-2xl text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Admin Access
          </h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            autoComplete="current-password"
            className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          />
          {error && (
            <p className="text-red-400 text-xs" style={{ fontFamily: "var(--font-inter)" }}>
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#C9A84C] text-[#1C1C1E] py-3 text-sm font-semibold tracking-wide hover:bg-[#E8C97A] disabled:opacity-60 transition-colors"
            style={{ fontFamily: "var(--font-inter)" }}
          >
            {submitting ? "Signing in…" : "Access Dashboard"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
