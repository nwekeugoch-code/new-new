import React from 'react';

const UsageGuard = ({ 
  usageType, // 'assessments', 'users', 'organizations'
  children, 
  fallback = null, 
  showUpgradePrompt = true,
  action = 'create' // 'create' or 'view'
}) => {
  // No usage restrictions - always allow access
  return children;
};

export default UsageGuard;