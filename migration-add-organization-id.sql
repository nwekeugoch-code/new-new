-- Migration to add organization_id column to users table
-- This fixes the "column organization_id does not exist" error

-- First, ensure organizations table exists
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  website TEXT,
  address TEXT,
  phone TEXT,
  email TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure organization_branding table exists
CREATE TABLE IF NOT EXISTS public.organization_branding (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE UNIQUE,
  logo_url TEXT,
  logo_dark_url TEXT,
  favicon_url TEXT,
  primary_color TEXT DEFAULT '#1976d2',
  secondary_color TEXT DEFAULT '#dc004e',
  accent_color TEXT DEFAULT '#f57c00',
  background_color TEXT DEFAULT '#ffffff',
  text_color TEXT DEFAULT '#333333',
  custom_css TEXT,
  report_header_text TEXT,
  report_footer_text TEXT,
  watermark_text TEXT,
  show_logo_in_reports BOOLEAN DEFAULT true,
  show_logo_in_header BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add organization_id column to users table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns 
                   WHERE table_name = 'users' AND column_name = 'organization_id') THEN
        ALTER TABLE public.users ADD COLUMN organization_id UUID REFERENCES public.organizations(id);
    END IF;
END $$;

-- Create index for better performance if it doesn't exist
CREATE INDEX IF NOT EXISTS idx_users_organization_id ON public.users(organization_id);

-- Enable RLS on tables
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_branding ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- Update RLS policies to ensure they work with the new column
-- (These policies should already exist from the main schema, but we'll ensure they're correct)

-- Drop and recreate the organization branding policies to ensure they work correctly
DROP POLICY IF EXISTS "Users can read organization branding" ON public.organization_branding;
CREATE POLICY "Users can read organization branding" ON public.organization_branding
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid()
    )
  );

DROP POLICY IF EXISTS "Users can create organization branding" ON public.organization_branding;
CREATE POLICY "Users can create organization branding" ON public.organization_branding
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid() AND users.role IN ('admin', 'manager')
    )
  );

DROP POLICY IF EXISTS "Users can update organization branding" ON public.organization_branding;
CREATE POLICY "Users can update organization branding" ON public.organization_branding
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid() AND users.role IN ('admin', 'manager')
    )
  );

-- Update the organizations policy to work with the new column
DROP POLICY IF EXISTS "Users can read own organization" ON public.organizations;
CREATE POLICY "Users can read own organization" ON public.organizations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organizations.id AND users.id = auth.uid()
    ) OR created_by = auth.uid()
  );

DROP POLICY IF EXISTS "Users can update own organization" ON public.organizations;
CREATE POLICY "Users can update own organization" ON public.organizations
  FOR UPDATE USING (
    created_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organizations.id AND users.id = auth.uid() AND users.role = 'admin'
    )
  );