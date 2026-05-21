-- Hartwell & Associates — Vercel Postgres Schema
-- Run this in: Vercel Dashboard → Storage → [your database] → Query

CREATE TABLE IF NOT EXISTS consultations (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT NOT NULL,
  email       TEXT NOT NULL,
  phone       TEXT NOT NULL,
  practice_area TEXT,
  description TEXT,
  preferred_time TEXT,
  status      TEXT DEFAULT 'new',
  created_at  TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS chatbot_leads (
  id          UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name        TEXT,
  phone       TEXT,
  issue_type  TEXT,
  conversation JSONB,
  status      TEXT DEFAULT 'new',
  created_at  TIMESTAMPTZ DEFAULT now()
);
