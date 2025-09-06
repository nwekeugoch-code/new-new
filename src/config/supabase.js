import { createClient } from '@supabase/supabase-js';

// Supabase configuration
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    'Missing Supabase environment variables. Please check your .env file and ensure REACT_APP_SUPABASE_URL and REACT_APP_SUPABASE_ANON_KEY are set.'
  );
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: true
  },
  realtime: {
    params: {
      eventsPerSecond: 10
    }
  }
});

// Database table names (constants for consistency)
export const TABLES = {
  USERS: 'users',
  ASSESSMENTS: 'assessments',
  QUALITY_STATEMENTS: 'quality_statements',
  EVIDENCE: 'evidence',
  REPORTS: 'reports',
  COLLABORATIONS: 'collaborations',
  ASSESSMENT_RESPONSES: 'assessment_responses',
  ORGANIZATIONS: 'organizations',
  ORGANIZATION_BRANDING: 'organization_branding'
};

// Storage bucket names
export const STORAGE_BUCKETS = {
  EVIDENCE_FILES: 'evidence-files',
  REPORT_EXPORTS: 'report-exports',
  ORGANIZATION_LOGOS: 'organization-logos'
};

export default supabase;