import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Consultation = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  practice_area?: string;
  description?: string;
  preferred_time?: string;
  status?: string;
  created_at?: string;
};

export type ChatbotLead = {
  id?: string;
  name?: string;
  phone?: string;
  issue_type?: string;
  conversation?: object;
  status?: string;
  created_at?: string;
};
