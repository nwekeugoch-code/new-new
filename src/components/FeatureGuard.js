import React from 'react';

const FeatureGuard = ({ 
  feature, 
  children, 
  fallback = null, 
  showUpgradePrompt = true,
  requiredPlan = null 
}) => {
  // No feature restrictions - always allow access
  return children;
};

export default FeatureGuard;