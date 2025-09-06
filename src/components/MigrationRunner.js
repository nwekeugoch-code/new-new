import React, { useState, useEffect } from 'react';
import { checkMigrationStatus, runSubscriptionMigration, seedSubscriptionPlans, fixRLSPolicies } from '../utils/migration';

const MigrationRunner = () => {
  const [migrationStatus, setMigrationStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [subscriptionMigrationStatus, setSubscriptionMigrationStatus] = useState(null);
  const [subscriptionLoading, setSubscriptionLoading] = useState(false);
  const [seedingLoading, setSeedingLoading] = useState(false);
  const [rlsPolicyStatus, setRlsPolicyStatus] = useState(null);
  const [rlsPolicyLoading, setRlsPolicyLoading] = useState(false);

  useEffect(() => {
    checkMigration();
  }, []);

  const checkMigration = async () => {
    setLoading(true);
    try {
      const status = await checkMigrationStatus();
      setMigrationStatus(status);
    } catch (error) {
      console.error('Error checking migration status:', error);
      setMigrationStatus({ needsMigration: true, error: error.message });
    }
    setLoading(false);
  };

  const handleSubscriptionMigration = async () => {
    setSubscriptionLoading(true);
    try {
      const result = await runSubscriptionMigration();
      setSubscriptionMigrationStatus(result);
      if (result.success) {
        // Auto-run seeding after successful migration
        setTimeout(() => handleSeedSubscriptionPlans(), 1000);
      }
    } catch (error) {
      console.error('Error running subscription migration:', error);
      setSubscriptionMigrationStatus({ success: false, error: error.message });
    }
    setSubscriptionLoading(false);
  };

  const handleSeedSubscriptionPlans = async () => {
    setSeedingLoading(true);
    try {
      const result = await seedSubscriptionPlans();
      setSubscriptionMigrationStatus(prev => ({
        ...prev,
        seedingResult: result
      }));
    } catch (error) {
      console.error('Error seeding subscription plans:', error);
      setSubscriptionMigrationStatus(prev => ({
        ...prev,
        seedingResult: { success: false, error: error.message }
      }));
    }
    setSeedingLoading(false);
  };

  const handleFixRLSPolicies = async () => {
    setRlsPolicyLoading(true);
    try {
      const result = await fixRLSPolicies();
      setRlsPolicyStatus(result);
    } catch (error) {
      console.error('Error fixing RLS policies:', error);
      setRlsPolicyStatus({ success: false, error: error.message });
    }
    setRlsPolicyLoading(false);
  };

  if (loading) {
    return (
      <div style={{ padding: '20px', backgroundColor: '#f0f0f0', margin: '10px', borderRadius: '5px' }}>
        <p>Checking database migration status...</p>
      </div>
    );
  }

  const renderSubscriptionMigration = () => (
    <div style={{ padding: '20px', backgroundColor: '#fff3cd', margin: '10px', borderRadius: '5px', border: '1px solid #ffeaa7' }}>
      <h3 style={{ color: '#856404', margin: '0 0 10px 0' }}>🔧 Subscription System Setup</h3>
      <p style={{ color: '#856404', margin: '0 0 15px 0' }}>Set up the subscription system tables and data.</p>
      
      <button 
        onClick={handleSubscriptionMigration}
        disabled={subscriptionLoading || seedingLoading}
        style={{
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '5px',
          cursor: subscriptionLoading || seedingLoading ? 'not-allowed' : 'pointer',
          marginRight: '10px',
          opacity: subscriptionLoading || seedingLoading ? 0.6 : 1
        }}
      >
        {subscriptionLoading ? 'Creating Tables...' : 'Setup Subscription System'}
      </button>
      
      {subscriptionMigrationStatus && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: subscriptionMigrationStatus.success ? '#d4edda' : '#f8d7da', borderRadius: '3px' }}>
          <p style={{ margin: '0', color: subscriptionMigrationStatus.success ? '#155724' : '#721c24' }}>
            {subscriptionMigrationStatus.success ? '✅' : '❌'} {subscriptionMigrationStatus.message || subscriptionMigrationStatus.error}
          </p>
          {subscriptionMigrationStatus.seedingResult && (
            <p style={{ margin: '5px 0 0 0', color: subscriptionMigrationStatus.seedingResult.success ? '#155724' : '#721c24' }}>
              {subscriptionMigrationStatus.seedingResult.success ? '✅' : '❌'} Seeding: {subscriptionMigrationStatus.seedingResult.message || subscriptionMigrationStatus.seedingResult.error}
            </p>
          )}
        </div>
      )}
    </div>
  );

  if (!migrationStatus?.needsMigration) {
    return (
      <div>
        <div style={{ padding: '20px', backgroundColor: '#d4edda', margin: '10px', borderRadius: '5px', border: '1px solid #c3e6cb' }}>
          <h3 style={{ color: '#155724', margin: '0 0 10px 0' }}>✅ Database Schema OK</h3>
          <p style={{ color: '#155724', margin: '0' }}>The organization_id column exists in the users table.</p>
        </div>
        {renderSubscriptionMigration()}
      </div>
    );
  }

  return (
    <div>
      <div style={{ padding: '20px', backgroundColor: '#f8d7da', margin: '10px', borderRadius: '5px', border: '1px solid #f5c6cb' }}>
        <h3 style={{ color: '#721c24', margin: '0 0 10px 0' }}>⚠️ Database Migration Required</h3>
        <p style={{ color: '#721c24', margin: '0 0 15px 0' }}>
          The organization_id column is missing from the users table. This needs to be added manually.
        </p>
        
        <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '3px', marginBottom: '15px' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Manual Migration Steps:</h4>
          <ol style={{ margin: '0', paddingLeft: '20px' }}>
            <li>Access your Supabase dashboard</li>
            <li>Go to the SQL Editor</li>
            <li>Run the migration script located at: <code>/database/migration-add-organization-id.sql</code></li>
            <li>Refresh this page to verify the migration</li>
          </ol>
        </div>
        
        <div style={{ backgroundColor: '#fff', padding: '15px', borderRadius: '3px', marginBottom: '15px' }}>
          <h4 style={{ margin: '0 0 10px 0' }}>Quick SQL (copy and paste):</h4>
          <pre style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '10px', 
            borderRadius: '3px', 
            fontSize: '12px',
            overflow: 'auto',
            margin: '0'
          }}>
{`-- Create organizations table if it doesn't exist
CREATE TABLE IF NOT EXISTS public.organizations (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT UNIQUE NOT NULL,
  description TEXT,
  created_by UUID REFERENCES auth.users(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add organization_id column to users table
ALTER TABLE public.users ADD COLUMN IF NOT EXISTS organization_id UUID REFERENCES public.organizations(id);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_users_organization_id ON public.users(organization_id);`}
          </pre>
        </div>
        
        <button 
          onClick={checkMigration}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '3px',
            cursor: 'pointer'
          }}
        >
          Check Again
        </button>
        
        <p style={{ color: '#721c24', margin: '15px 0 0 0', fontSize: '14px' }}>
          <strong>Error:</strong> {migrationStatus.error}
        </p>
      </div>
      {renderSubscriptionMigration()}
      {renderRLSPolicyFix()}
    </div>
  );

  function renderRLSPolicyFix() {
    return (
      <div style={{ backgroundColor: '#fff3cd', padding: '15px', margin: '10px 0', borderRadius: '5px', border: '1px solid #ffeaa7' }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#856404' }}>🔒 Fix RLS Policy Issues</h3>
        <p style={{ margin: '0 0 15px 0', color: '#856404' }}>
          If you're experiencing "infinite recursion detected in policy" errors, click the button below to fix the RLS policies.
        </p>
        
        <button 
          onClick={handleFixRLSPolicies}
          disabled={rlsPolicyLoading}
          style={{
            backgroundColor: rlsPolicyLoading ? '#6c757d' : '#fd7e14',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '3px',
            cursor: rlsPolicyLoading ? 'not-allowed' : 'pointer',
            marginRight: '10px'
          }}
        >
          {rlsPolicyLoading ? 'Fixing Policies...' : 'Fix RLS Policies'}
        </button>
        
        {rlsPolicyStatus && (
          <div style={{ 
            marginTop: '15px', 
            padding: '10px', 
            borderRadius: '3px',
            backgroundColor: rlsPolicyStatus.success ? '#d4edda' : '#f8d7da',
            color: rlsPolicyStatus.success ? '#155724' : '#721c24'
          }}>
            <strong>{rlsPolicyStatus.success ? 'Success:' : 'Error:'}</strong> {rlsPolicyStatus.message || rlsPolicyStatus.error}
          </div>
        )}
      </div>
    );
  }
};

export default MigrationRunner;