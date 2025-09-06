import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CircularProgress, Typography, Box, Alert } from '@mui/material';

/**
 * Component to handle OAuth authentication callbacks
 * This component processes the OAuth provider's response after user authentication
 */
const OAuthCallback = () => {
  const { handleOAuthCallback } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const processOAuthCallback = async () => {
      try {
        // Parse the URL search params
        const searchParams = new URLSearchParams(location.search);
        const code = searchParams.get('code');
        const state = searchParams.get('state');
        const error = searchParams.get('error');
        
        // Check for errors from OAuth provider
        if (error) {
          throw new Error(`OAuth provider error: ${error}`);
        }
        
        if (!code) {
          throw new Error('No authorization code received from OAuth provider');
        }
        
        // Extract provider from state or from URL path
        let provider;
        if (state) {
          try {
            const stateObj = JSON.parse(atob(state));
            provider = stateObj.provider;
          } catch (e) {
            console.error('Error parsing state:', e);
          }
        }
        
        // If provider not found in state, try to extract from URL path
        if (!provider) {
          const pathParts = location.pathname.split('/');
          provider = pathParts[pathParts.length - 1]; // Last part of the path
        }
        
        if (!provider) {
          throw new Error('Could not determine OAuth provider');
        }
        
        // Process the OAuth callback
        await handleOAuthCallback(provider, code);
        
        // Redirect to dashboard on success
        navigate('/dashboard');
      } catch (err) {
        console.error('OAuth callback processing error:', err);
        setError(err.message || 'Authentication failed');
        setLoading(false);
        
        // Redirect to login after a delay if there's an error
        setTimeout(() => {
          navigate('/login');
        }, 3000);
      }
    };

    processOAuthCallback();
  }, [handleOAuthCallback, location, navigate, setError, setLoading]);

  if (error) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
        <Typography variant="body1">
          Redirecting to login page...
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 8 }}>
      <CircularProgress />
      <Typography variant="h6" sx={{ mt: 2 }}>
        Completing authentication...
      </Typography>
    </Box>
  );
};

export default OAuthCallback;