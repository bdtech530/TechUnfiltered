CREATE TABLE public.registrations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  age_range text NOT NULL,
  city text NOT NULL,
  institution text,
  status text NOT NULL,
  interests text[] NOT NULL DEFAULT '{}',
  experience_level text NOT NULL,
  expectations text NOT NULL,
  hoped_outcome text,
  attendance text NOT NULL,
  preferred_times text[] NOT NULL DEFAULT '{}',
  heard_from text,
  consent boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.registrations TO anon, authenticated;
GRANT ALL ON public.registrations TO service_role;
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can register" ON public.registrations FOR INSERT TO anon, authenticated
WITH CHECK (consent = true AND char_length(full_name) BETWEEN 2 AND 100 AND char_length(email) <= 255 AND char_length(expectations) BETWEEN 5 AND 1000);