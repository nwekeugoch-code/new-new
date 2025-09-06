/**
 * OAuth configuration settings
 * Contains client IDs and redirect URIs for OAuth providers
 */

const oauthConfig = {
  // Base URL for redirects - should be updated based on environment
  baseUrl: process.env.REACT_APP_URL || window.location.origin,
  
  // Google OAuth configuration
  google: {
    clientId: process.env.REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID',
    redirectUri: '/auth/callback/google',
    scope: 'email profile',
  },
  
  // Microsoft OAuth configuration
  microsoft: {
    clientId: process.env.REACT_APP_MICROSOFT_CLIENT_ID || 'YOUR_MICROSOFT_CLIENT_ID',
    redirectUri: '/auth/callback/microsoft',
    scope: 'user.read email openid profile',
    tenant: 'common', // Use 'common' for multi-tenant applications
  },
  
  // Get the full redirect URI for a provider
  getRedirectUri: (provider) => {
    const config = oauthConfig[provider];
    if (!config) return null;
    
    // Ensure baseUrl doesn't end with a slash and redirectUri starts with a slash
    const baseUrl = oauthConfig.baseUrl.endsWith('/') 
      ? oauthConfig.baseUrl.slice(0, -1) 
      : oauthConfig.baseUrl;
      
    const redirectPath = config.redirectUri.startsWith('/') 
      ? config.redirectUri 
      : `/${config.redirectUri}`;
      
    return `${baseUrl}${redirectPath}`;
  },
  
  // Generate state parameter for OAuth requests
  generateState: (provider, additionalData = {}) => {
    const stateObj = {
      provider,
      timestamp: Date.now(),
      ...additionalData
    };
    
    // Base64 encode the state object
    return btoa(JSON.stringify(stateObj));
  }
};

export default oauthConfig;