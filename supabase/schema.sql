-- SkillPath database schema for Supabase (PostgreSQL)
-- Run this once in your Supabase Dashboard -> SQL Editor -> New query.

CREATE TABLE IF NOT EXISTS public.users (
  id            BIGSERIAL PRIMARY KEY,
  full_name     VARCHAR(100) NOT NULL,
  student_id    VARCHAR(20)  NOT NULL UNIQUE,
  email         VARCHAR(150) NOT NULL UNIQUE,
  phone         VARCHAR(25)  NOT NULL DEFAULT '',
  university    VARCHAR(150) NOT NULL,
  degree        VARCHAR(100) NOT NULL,
  academic_year VARCHAR(20)  NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Everything a student saves (profile, answers, assignments, roadmap progress...)
-- one row per student per key
CREATE TABLE IF NOT EXISTS public.user_data (
  user_id    BIGINT       NOT NULL REFERENCES public.users(id) ON DELETE CASCADE,
  data_key   VARCHAR(100) NOT NULL,
  data_value TEXT         NOT NULL,
  updated_at TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, data_key)
);

CREATE INDEX IF NOT EXISTS idx_user_data_user_id ON public.user_data(user_id);

-- Keep updated_at current whenever a row is updated
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_user_data_updated_at ON public.user_data;
CREATE TRIGGER trg_user_data_updated_at
  BEFORE UPDATE ON public.user_data
  FOR EACH ROW
  EXECUTE FUNCTION public.set_updated_at();

-- Enable Row Level Security with no public anon/authenticated policies.
-- SkillPath reads/writes exclusively from the backend server using DATABASE_URL.
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_data ENABLE ROW LEVEL SECURITY;
