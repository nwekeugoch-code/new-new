import React from 'react';
import { Button } from '@mui/material';
import GoogleIcon from '@mui/icons-material/Google';
import MicrosoftIcon from '@mui/icons-material/Microsoft';

/**
 * OAuth login button component
 * Renders a button for OAuth authentication with specified provider
 * 
 * @param {Object} props - Component props
 * @param {string} props.provider - OAuth provider ('google' or 'microsoft')
 * @param {Function} props.onClick - Click handler function
 * @param {boolean} props.disabled - Whether the button is disabled
 * @param {Object} props.sx - Additional MUI styling
 */
const OAuthButton = ({ provider, onClick, disabled = false, sx = {} }) => {
  // Configure button based on provider
  const getProviderConfig = () => {
    switch (provider.toLowerCase()) {
      case 'google':
        return {
          icon: <GoogleIcon />,
          text: 'Sign in with Google',
          color: '#4285F4',
        };
      case 'microsoft':
        return {
          icon: <MicrosoftIcon />,
          text: 'Sign in with Microsoft',
          color: '#2F2F2F',
        };
      default:
        return {
          icon: null,
          text: `Sign in with ${provider}`,
          color: '#757575',
        };
    }
  };

  const { icon, text, color } = getProviderConfig();

  return (
    <Button
      fullWidth
      variant="outlined"
      startIcon={icon}
      onClick={onClick}
      disabled={disabled}
      sx={{
        borderColor: color,
        color: color,
        '&:hover': {
          borderColor: color,
          backgroundColor: `${color}10`,
        },
        ...sx
      }}
    >
      {text}
    </Button>
  );
};

export default OAuthButton;