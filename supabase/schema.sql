-- Supabase Schema for Piyush Sahu Portfolio
-- Run this SQL inside your Supabase SQL Editor

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Contact Messages Table
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL CHECK (char_length(trim(name)) >= 2),
  email TEXT NOT NULL CHECK (position('@' IN email) > 1),
  subject TEXT DEFAULT 'Recruiter / Collaboration Inquiry',
  message TEXT NOT NULL CHECK (char_length(trim(message)) >= 5),
  source TEXT DEFAULT 'portfolio-web',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Chatbot Logs Table (PiyushAI)
CREATE TABLE IF NOT EXISTS public.chatbot_logs (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id TEXT NOT NULL DEFAULT 'anonymous',
  user_message TEXT NOT NULL,
  assistant_reply TEXT NOT NULL,
  provider TEXT NOT NULL DEFAULT 'knowledge-base',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.chatbot_logs ENABLE ROW LEVEL SECURITY;

-- Drop existing policies if re-running script
DROP POLICY IF EXISTS "Allow public insert on contact_messages" ON public.contact_messages;
DROP POLICY IF EXISTS "Allow public insert on chatbot_logs" ON public.chatbot_logs;

-- Allow anonymous/public inserts from portfolio frontend & backend anon client
CREATE POLICY "Allow public insert on contact_messages"
  ON public.contact_messages
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Allow public insert on chatbot_logs"
  ON public.chatbot_logs
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Optional indexes for dashboard querying
CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON public.contact_messages (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_chatbot_logs_created_at
  ON public.chatbot_logs (created_at DESC);
