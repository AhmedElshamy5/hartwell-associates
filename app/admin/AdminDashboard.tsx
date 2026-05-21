"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Users, MessageSquare, FileText, Clock, RefreshCw, Lock } from "lucide-react";

interface Consultation {
  id: string;
  name: string;
  email: string;
  phone: string;
  practice_area?: string;
  description?: string;
  preferred_time?: string;
  status: string;
  created_at: string;
}

interface ChatLead {
  id: string;
  name?: string;
  phone?: string;
  issue_type?: string;
  status: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [leads, setLeads] = useState<ChatLead[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"consultations" | "leads">("consultations");

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    const adminPassword = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? "hartwell2025";
    if (password === adminPassword) {
      setAuthed(true);
      loadData();
    } else {
      setAuthError("Incorrect password.");
    }
  }

  async function loadData() {
    setLoading(true);
    try {
      const [consultsRes, leadsRes] = await Promise.all([
        fetch("/api/admin?type=consultations"),
        fetch("/api/admin?type=leads"),
      ]);
      const consultsData = await consultsRes.json();
      const leadsData = await leadsRes.json();
      if (consultsData.data) setConsultations(consultsData.data);
      if (leadsData.data) setLeads(leadsData.data);
    } catch (err) {
      console.error("Failed to load data:", err);
    } finally {
      setLoading(false);
    }
  }

  if (!authed) {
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
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white text-sm focus:outline-none focus:border-[#C9A84C] transition-colors"
              style={{ fontFamily: "var(--font-inter)" }}
            />
            {authError && (
              <p className="text-red-400 text-xs" style={{ fontFamily: "var(--font-inter)" }}>
                {authError}
              </p>
            )}
            <button
              type="submit"
              className="w-full bg-[#C9A84C] text-[#1C1C1E] py-3 text-sm font-semibold tracking-wide hover:bg-[#E8C97A] transition-colors"
              style={{ fontFamily: "var(--font-inter)" }}
            >
              Access Dashboard
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1C1C1E]">
      {/* Header */}
      <header className="border-b border-white/10 px-6 lg:px-12 py-5 flex items-center justify-between">
        <div>
          <h1
            className="text-xl text-white"
            style={{ fontFamily: "var(--font-cormorant)" }}
          >
            Hartwell & Associates — Admin
          </h1>
          <p
            className="text-xs text-white/30 mt-0.5"
            style={{ fontFamily: "var(--font-jetbrains)" }}
          >
            Consultation & Lead Management
          </p>
        </div>
        <button
          onClick={loadData}
          className="flex items-center gap-2 text-xs text-white/40 hover:text-[#C9A84C] transition-colors"
          style={{ fontFamily: "var(--font-inter)" }}
        >
          <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </header>

      <div className="max-w-6xl mx-auto px-6 lg:px-12 py-10">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          {[
            {
              label: "New Consultations",
              value: consultations.filter((c) => c.status === "new").length,
              icon: <FileText size={20} />,
            },
            {
              label: "Chat Leads",
              value: leads.filter((l) => l.status === "new").length,
              icon: <MessageSquare size={20} />,
            },
            {
              label: "Total Inquiries",
              value: consultations.length + leads.length,
              icon: <Users size={20} />,
            },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-white/40">{stat.icon}</span>
                <span
                  className="text-3xl text-[#C9A84C]"
                  style={{ fontFamily: "var(--font-cormorant)" }}
                >
                  {stat.value}
                </span>
              </div>
              <p className="text-xs text-white/40" style={{ fontFamily: "var(--font-jetbrains)" }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-0 mb-8 border-b border-white/10">
          {[
            { key: "consultations", label: "Consultations", count: consultations.length },
            { key: "leads", label: "Chat Leads", count: leads.length },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`px-6 py-3 text-sm transition-all border-b-2 ${
                activeTab === tab.key
                  ? "text-[#C9A84C] border-[#C9A84C]"
                  : "text-white/40 border-transparent hover:text-white/70"
              }`}
              style={{ fontFamily: "var(--font-inter)" }}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* Table */}
        {activeTab === "consultations" ? (
          <div className="space-y-3">
            {loading ? (
              <p className="text-white/30 text-sm py-8 text-center" style={{ fontFamily: "var(--font-inter)" }}>
                Loading...
              </p>
            ) : consultations.length === 0 ? (
              <p className="text-white/30 text-sm py-8 text-center" style={{ fontFamily: "var(--font-inter)" }}>
                No consultation requests yet.
              </p>
            ) : (
              consultations.map((c) => (
                <motion.div
                  key={c.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 p-5 hover:border-[#C9A84C]/30 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span
                          className="text-white text-lg"
                          style={{ fontFamily: "var(--font-cormorant)" }}
                        >
                          {c.name}
                        </span>
                        {c.status === "new" && (
                          <span
                            className="text-[10px] bg-[#C9A84C] text-[#1C1C1E] px-2 py-0.5 tracking-wider"
                            style={{ fontFamily: "var(--font-jetbrains)" }}
                          >
                            NEW
                          </span>
                        )}
                      </div>
                      <div
                        className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/40"
                        style={{ fontFamily: "var(--font-inter)" }}
                      >
                        <span>{c.email}</span>
                        <span>{c.phone}</span>
                        {c.practice_area && (
                          <span className="text-[#C9A84C]/70">{c.practice_area}</span>
                        )}
                        {c.preferred_time && (
                          <span className="flex items-center gap-1">
                            <Clock size={10} />
                            {c.preferred_time}
                          </span>
                        )}
                      </div>
                      {c.description && (
                        <p
                          className="text-xs text-white/40 mt-2 leading-relaxed"
                          style={{ fontFamily: "var(--font-inter)" }}
                        >
                          {c.description}
                        </p>
                      )}
                    </div>
                    <div
                      className="text-xs text-white/25 flex-shrink-0"
                      style={{ fontFamily: "var(--font-jetbrains)" }}
                    >
                      {new Date(c.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {leads.length === 0 ? (
              <p className="text-white/30 text-sm py-8 text-center" style={{ fontFamily: "var(--font-inter)" }}>
                No chat leads yet.
              </p>
            ) : (
              leads.map((l) => (
                <motion.div
                  key={l.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/5 border border-white/10 p-5"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span
                      className="text-white text-lg"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      {l.name ?? "Anonymous"}
                    </span>
                    {l.status === "new" && (
                      <span
                        className="text-[10px] bg-[#C9A84C] text-[#1C1C1E] px-2 py-0.5 tracking-wider"
                        style={{ fontFamily: "var(--font-jetbrains)" }}
                      >
                        NEW
                      </span>
                    )}
                  </div>
                  <div
                    className="flex flex-wrap gap-x-6 gap-y-1 text-xs text-white/40"
                    style={{ fontFamily: "var(--font-inter)" }}
                  >
                    {l.phone && <span>{l.phone}</span>}
                    {l.issue_type && (
                      <span className="text-[#C9A84C]/70">{l.issue_type}</span>
                    )}
                    <span>
                      {new Date(l.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
