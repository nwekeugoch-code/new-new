-- CQC Assessment Application Database Schema
-- Run this SQL in your Supabase SQL Editor to create all necessary tables

-- Enable Row Level Security
-- Note: JWT secret should be set in Supabase dashboard, not via SQL
-- ALTER DATABASE postgres SET "app.jwt_secret" TO 'your-jwt-secret';

-- Create custom types (with IF NOT EXISTS to prevent errors on re-run)
DO $$ BEGIN
    CREATE TYPE assessment_status AS ENUM ('draft', 'in_progress', 'completed', 'submitted');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE evidence_type AS ENUM ('document', 'image', 'video', 'audio', 'link', 'text');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE user_role AS ENUM ('admin', 'assessor', 'manager', 'viewer');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE collaboration_permission AS ENUM ('read', 'write', 'admin');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

-- Organizations table for branding and multi-tenancy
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

-- Organization branding table
CREATE TABLE IF NOT EXISTS public.organization_branding (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  organization_id UUID REFERENCES public.organizations(id) ON DELETE CASCADE UNIQUE,
  logo_url TEXT, -- URL to uploaded logo file
  logo_dark_url TEXT, -- URL to dark mode logo (optional)
  favicon_url TEXT, -- URL to custom favicon
  primary_color TEXT DEFAULT '#1976d2', -- Primary brand color
  secondary_color TEXT DEFAULT '#dc004e', -- Secondary brand color
  accent_color TEXT DEFAULT '#f57c00', -- Accent color
  background_color TEXT DEFAULT '#ffffff', -- Background color
  text_color TEXT DEFAULT '#333333', -- Primary text color
  custom_css TEXT, -- Custom CSS for advanced branding
  report_header_text TEXT, -- Custom header text for reports
  report_footer_text TEXT, -- Custom footer text for reports
  watermark_text TEXT, -- Watermark text for documents
  show_logo_in_reports BOOLEAN DEFAULT true,
  show_logo_in_header BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  full_name TEXT,
  role user_role DEFAULT 'assessor',
  organization_id UUID REFERENCES public.organizations(id),
  organization TEXT, -- Keep for backward compatibility
  department TEXT,
  phone TEXT,
  avatar_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Quality Statements table
CREATE TABLE IF NOT EXISTS public.quality_statements (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL, -- e.g., 'S1.1', 'S1.2', etc.
  title TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL, -- e.g., 'Safe', 'Effective', 'Caring', 'Responsive', 'Well-led'
  subcategory TEXT,
  guidance_text TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assessments table
CREATE TABLE IF NOT EXISTS public.assessments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  organization_name TEXT NOT NULL,
  location TEXT,
  assessment_type TEXT DEFAULT 'comprehensive', -- 'comprehensive', 'focused', 'follow-up'
  status assessment_status DEFAULT 'draft',
  start_date DATE,
  end_date DATE,
  lead_assessor_id UUID REFERENCES public.users(id),
  created_by UUID REFERENCES public.users(id) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Assessment Responses table (stores responses to quality statements)
CREATE TABLE IF NOT EXISTS public.assessment_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
  quality_statement_id UUID REFERENCES public.quality_statements(id),
  score INTEGER CHECK (score >= 1 AND score <= 4), -- 1=Inadequate, 2=Requires Improvement, 3=Good, 4=Outstanding
  rationale TEXT,
  key_findings TEXT,
  areas_for_improvement TEXT,
  good_practice TEXT,
  responded_by UUID REFERENCES public.users(id),
  responded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(assessment_id, quality_statement_id)
);

-- Evidence table
CREATE TABLE IF NOT EXISTS public.evidence (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_response_id UUID REFERENCES public.assessment_responses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  type evidence_type NOT NULL,
  file_url TEXT, -- For documents, images, videos, audio
  file_name TEXT,
  file_size BIGINT,
  content TEXT, -- For text evidence or link URLs
  metadata JSONB, -- Additional metadata (e.g., file type, dimensions, etc.)
  uploaded_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Reports table
CREATE TABLE IF NOT EXISTS public.reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  report_type TEXT DEFAULT 'standard', -- 'standard', 'summary', 'detailed'
  content JSONB, -- Structured report content
  template_id TEXT, -- Reference to report template
  generated_by UUID REFERENCES public.users(id),
  generated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  file_url TEXT, -- URL to exported report file
  is_final BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Collaborations table (for sharing assessments)
CREATE TABLE IF NOT EXISTS public.collaborations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  assessment_id UUID REFERENCES public.assessments(id) ON DELETE CASCADE,
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  permission collaboration_permission DEFAULT 'read',
  invited_by UUID REFERENCES public.users(id),
  invited_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  accepted_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(assessment_id, user_id)
);

-- Assessment Templates table (optional - for reusable assessment templates)
CREATE TABLE IF NOT EXISTS public.assessment_templates (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  template_data JSONB, -- Structured template configuration
  is_public BOOLEAN DEFAULT false,
  created_by UUID REFERENCES public.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_assessments_created_by ON public.assessments(created_by);
CREATE INDEX IF NOT EXISTS idx_assessments_status ON public.assessments(status);
CREATE INDEX IF NOT EXISTS idx_assessment_responses_assessment_id ON public.assessment_responses(assessment_id);
CREATE INDEX IF NOT EXISTS idx_assessment_responses_quality_statement_id ON public.assessment_responses(quality_statement_id);
CREATE INDEX IF NOT EXISTS idx_evidence_assessment_response_id ON public.evidence(assessment_response_id);
CREATE INDEX IF NOT EXISTS idx_collaborations_assessment_id ON public.collaborations(assessment_id);
CREATE INDEX IF NOT EXISTS idx_collaborations_user_id ON public.collaborations(user_id);
CREATE INDEX IF NOT EXISTS idx_reports_assessment_id ON public.reports(assessment_id);
CREATE INDEX IF NOT EXISTS idx_users_organization_id ON public.users(organization_id);
CREATE INDEX IF NOT EXISTS idx_organizations_created_by ON public.organizations(created_by);
CREATE INDEX IF NOT EXISTS idx_organization_branding_organization_id ON public.organization_branding(organization_id);

-- Enable Row Level Security (RLS)
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_branding ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.collaborations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quality_statements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.assessment_templates ENABLE ROW LEVEL SECURITY;

-- RLS Policies

-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON public.users
  FOR SELECT USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile" ON public.users
  FOR UPDATE USING (auth.uid() = id);

-- Organizations policies
-- Users can read organizations they belong to
CREATE POLICY "Users can read own organization" ON public.organizations
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organizations.id AND users.id = auth.uid()
    ) OR created_by = auth.uid()
  );

-- Users can create organizations
CREATE POLICY "Users can create organizations" ON public.organizations
  FOR INSERT WITH CHECK (auth.uid() = created_by);

-- Users can update organizations they created or are admins of
CREATE POLICY "Users can update own organization" ON public.organizations
  FOR UPDATE USING (
    created_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organizations.id AND users.id = auth.uid() AND users.role = 'admin'
    )
  );

-- Organization branding policies
-- Users can read branding for their organization
CREATE POLICY "Users can read organization branding" ON public.organization_branding
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid()
    )
  );

-- Users can create branding for their organization
CREATE POLICY "Users can create organization branding" ON public.organization_branding
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid() AND users.role IN ('admin', 'manager')
    )
  );

-- Users can update branding for their organization if they are admin/manager
CREATE POLICY "Users can update organization branding" ON public.organization_branding
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM public.users 
      WHERE users.organization_id = organization_branding.organization_id AND users.id = auth.uid() AND users.role IN ('admin', 'manager')
    )
  );

-- Users can read assessments they created or are lead assessor
CREATE POLICY "Users can read own assessments" ON public.assessments
  FOR SELECT USING (
    auth.uid() = created_by OR 
    auth.uid() = lead_assessor_id
  );

-- Separate policy for collaboration access to avoid recursion
CREATE POLICY "Users can read collaborated assessments" ON public.assessments
  FOR SELECT USING (
    id IN (
      SELECT assessment_id FROM public.collaborations 
      WHERE user_id = auth.uid()
    )
  );

-- Users can create assessments
CREATE POLICY "Users can create assessments" ON public.assessments
  FOR INSERT WITH CHECK (auth.uid() = created_by);

-- Users can update assessments they created
CREATE POLICY "Users can update own assessments" ON public.assessments
  FOR UPDATE USING (auth.uid() = created_by);

-- Separate policy for collaboration write access to avoid recursion
CREATE POLICY "Users can update collaborated assessments" ON public.assessments
  FOR UPDATE USING (
    id IN (
      SELECT assessment_id FROM public.collaborations 
      WHERE user_id = auth.uid() AND permission IN ('write', 'admin')
    )
  );

-- Assessment responses policies
CREATE POLICY "Users can read assessment responses" ON public.assessment_responses
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = assessment_responses.assessment_id AND (
        created_by = auth.uid() OR 
        lead_assessor_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM public.collaborations 
          WHERE assessment_id = assessments.id AND user_id = auth.uid()
        )
      )
    )
  );

CREATE POLICY "Users can create assessment responses" ON public.assessment_responses
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = assessment_responses.assessment_id AND (
        created_by = auth.uid() OR 
        lead_assessor_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM public.collaborations 
          WHERE assessment_id = assessments.id AND user_id = auth.uid() AND permission IN ('write', 'admin')
        )
      )
    )
  );

-- Quality statements are readable by all authenticated users
CREATE POLICY "Quality statements are readable" ON public.quality_statements
  FOR SELECT USING (auth.jwt() ->> 'role' = 'authenticated');

-- Evidence policies
CREATE POLICY "Users can read evidence" ON public.evidence
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.assessment_responses ar
      JOIN public.assessments a ON ar.assessment_id = a.id
      WHERE ar.id = evidence.assessment_response_id AND (
        a.created_by = auth.uid() OR 
        a.lead_assessor_id = auth.uid() OR
        EXISTS (
          SELECT 1 FROM public.collaborations 
          WHERE assessment_id = a.id AND user_id = auth.uid()
        )
      )
    )
  );

-- Reports policies
CREATE POLICY "Users can read reports" ON public.reports
  FOR SELECT USING (
    generated_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = reports.assessment_id AND (
        created_by = auth.uid() OR 
        lead_assessor_id = auth.uid()
      )
    ) OR
    EXISTS (
      SELECT 1 FROM public.collaborations 
      WHERE assessment_id = reports.assessment_id AND user_id = auth.uid()
    )
  );

CREATE POLICY "Users can create reports" ON public.reports
  FOR INSERT WITH CHECK (
    generated_by = auth.uid() AND
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = reports.assessment_id AND (
        created_by = auth.uid() OR 
        lead_assessor_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can update reports" ON public.reports
  FOR UPDATE USING (
    generated_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = reports.assessment_id AND (
        created_by = auth.uid() OR 
        lead_assessor_id = auth.uid()
      )
    )
  );

CREATE POLICY "Users can delete reports" ON public.reports
  FOR DELETE USING (
    generated_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = reports.assessment_id AND created_by = auth.uid()
    )
  );

-- Collaborations policies
CREATE POLICY "Users can read collaborations" ON public.collaborations
  FOR SELECT USING (
    user_id = auth.uid() OR 
    invited_by = auth.uid() OR
    EXISTS (
      SELECT 1 FROM public.assessments 
      WHERE id = collaborations.assessment_id AND created_by = auth.uid()
    )
  );

-- Functions for automatic timestamp updates
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON public.users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON public.organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_organization_branding_updated_at BEFORE UPDATE ON public.organization_branding FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assessments_updated_at BEFORE UPDATE ON public.assessments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assessment_responses_updated_at BEFORE UPDATE ON public.assessment_responses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_evidence_updated_at BEFORE UPDATE ON public.evidence FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_reports_updated_at BEFORE UPDATE ON public.reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_quality_statements_updated_at BEFORE UPDATE ON public.quality_statements FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_assessment_templates_updated_at BEFORE UPDATE ON public.assessment_templates FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, full_name)
  VALUES (NEW.id, NEW.email, NEW.raw_user_meta_data->>'full_name');
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create user profile on signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Subscription-related tables and functions have been removed