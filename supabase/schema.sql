-- PromptOS Auto-Backend: PostgreSQL Schema for PromptOS App
CREATE TABLE IF NOT EXISTS public.items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  status text DEFAULT 'active',
  priority text DEFAULT 'medium',
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE public.items ENABLE ROW LEVEL SECURITY;

-- Allow public read access (for anon API keys)
DROP POLICY IF EXISTS "Public read access for items" ON public.items;
CREATE POLICY "Public read access for items"
ON public.items FOR SELECT
USING (true);

-- Allow authenticated/anon insert access
DROP POLICY IF EXISTS "Public insert access for items" ON public.items;
CREATE POLICY "Public insert access for items"
ON public.items FOR INSERT
WITH CHECK (true);
