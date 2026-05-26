-- ─── LearnOS: Supabase Schema & Seed ──────────────────────────────────────────
-- Run this in your Supabase SQL Editor (Dashboard → SQL Editor → New query)

-- 1. Create the courses table
CREATE TABLE IF NOT EXISTS public.courses (
  id          uuid        PRIMARY KEY DEFAULT gen_random_uuid(),
  title       text        NOT NULL,
  progress    integer     NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  icon_name   text        NOT NULL DEFAULT 'BookOpen',
  created_at  timestamptz NOT NULL DEFAULT now()
);

-- 2. Enable Row Level Security (best practice)
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- 3. Public read policy (allows anonymous key to read courses)
CREATE POLICY "Allow public read" ON public.courses
  FOR SELECT USING (true);

-- 4. Seed data — 4 realistic courses
INSERT INTO public.courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns',         75,  'Layers'),
  ('System Design Fundamentals',      40,  'Network'),
  ('TypeScript Deep Dive',            90,  'Code2'),
  ('Next.js 14 & App Router',         20,  'Zap');

-- 5. (Optional) View to verify
-- SELECT * FROM public.courses ORDER BY created_at;
