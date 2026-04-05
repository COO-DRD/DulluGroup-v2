-- Dullu Group · Sovereign Intelligence Terminal
-- Comprehensive Database Schema · Superseding all previous definitions

-- 1. PROFILES & SUBSCRIPTION DATA
-- Extends the standard Supabase profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS vault_tier text DEFAULT 'none' 
  CHECK (vault_tier IN ('none', 'FOUNDER_VAULT', 'AUDIT_ONLY', 'SOVEREIGN_PARTNER'));
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS is_active_subscriber boolean DEFAULT false;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS trial_ends_at timestamptz;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS last_diagnostic_at timestamptz;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS gap_score integer CHECK (gap_score BETWEEN 0 AND 100);

-- 2. CONTENT INFRASTRUCTURE (The Hub / Media Wing)
-- Powers fetchArticles in src/lib/content.ts
CREATE TABLE IF NOT EXISTS content_articles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  pillar text NOT NULL CHECK (pillar IN ('P1', 'P2', 'P3', 'VOC', 'FIELD_NOTES')),
  content_body text,                               -- Full markdown content
  read_time_mins integer DEFAULT 5,
  is_published boolean DEFAULT false,
  published_at timestamptz DEFAULT now(),
  author_id uuid REFERENCES auth.users(id),
  cover_image_url text
);

-- RLS: Public can read published articles, staff can manage all
ALTER TABLE content_articles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public can view published articles" 
  ON content_articles FOR SELECT 
  USING (is_published = true);

-- 3. DIAGNOSTIC REPOSITORY (The Studio / Stella Scan)
-- Captures logic from src/app/pages/Studio.tsx
CREATE TABLE IF NOT EXISTS diagnostic_reports (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  session_id text,                                 -- Anonymous tracking before login
  answers jsonb NOT NULL,                          -- The 10 Stella scan answers
  gap_score integer NOT NULL DEFAULT 0,
  stella_analysis text,                            -- Stella's generated summary
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'triage_unlocked', 'audit_unlocked')),
  memo_url text,                                   -- Path to generated Architecture Memo
  created_at timestamptz DEFAULT now()
);

-- RLS: Users only see their own diagnostic history
ALTER TABLE diagnostic_reports ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can only view their own reports"
  ON diagnostic_reports FOR SELECT
  USING (auth.uid() = user_id);

-- 4. NEWSLETTER & LEAD CAPTURE (The Dispatch)
CREATE TABLE IF NOT EXISTS dispatch_subscribers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  first_name text,
  source text NOT NULL DEFAULT 'web_foyer',        -- Foyer, Media, Shop, Studio
  status text DEFAULT 'active' CHECK (status IN ('active', 'unsubscribed')),
  subscribed_at timestamptz DEFAULT now()
);

-- 5. SOVEREIGN SHOP & PAYMENTS
-- Central log for all transactions matching KES 500 - 85,000 tiers
CREATE TABLE IF NOT EXISTS payments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES auth.users(id),
  product_id text NOT NULL,                        -- sgc-playbook, triage-audit, founder-vault
  amount integer NOT NULL,                         -- in KES
  usd_equivalent real,
  currency text DEFAULT 'KES' CHECK (currency IN ('KES','USD')),
  method text CHECK (method IN ('mpesa','stripe')),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'failed')),
  external_ref text,                               -- M-Pesa Transaction ID
  created_at timestamptz DEFAULT now()
);

-- RLS: User visibility strictly limited
ALTER TABLE payments ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users only see own payments" 
  ON payments FOR SELECT 
  USING (auth.uid() = user_id);

-- 6. VAULT EXCLUSIVE REPOSITORY
-- Secured assets for Founders
CREATE TABLE IF NOT EXISTS vault_exclusive_content (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  slug text UNIQUE NOT NULL,
  content_body text,
  file_url text,                                   -- Supabase Storage link
  type text CHECK (type IN ('framework', 'memo', 'recording', 'blueprint')),
  tier_required text DEFAULT 'FOUNDER_VAULT',
  published_at timestamptz DEFAULT now()
);

ALTER TABLE vault_exclusive_content ENABLE ROW LEVEL SECURITY;
-- Policy for authenticated members only (enforced at API layer based on profile.vault_tier)
