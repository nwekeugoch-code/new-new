import React, { createContext, useContext, useState, useEffect } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useAuth } from './AuthContext';
import { brandingService } from '../services/brandingService';
import baseTheme from '../theme';

const BrandingThemeContext = createContext();

export const useBrandingTheme = () => {
  const context = useContext(BrandingThemeContext);
  if (!context) {
    throw new Error('useBrandingTheme must be used within a BrandingThemeProvider');
  }
  return context;
};

export const BrandingThemeProvider = ({ children }) => {
  const { user } = useAuth();
  const [brandingData, setBrandingData] = useState(null);
  const [theme, setTheme] = useState(baseTheme);
  const [loading, setLoading] = useState(false);

  const loadBranding = async () => {
    if (!user?.organization_id) return;
    
    try {
      setLoading(true);
      const branding = await brandingService.getBranding(user.organization_id);
      setBrandingData(branding);
      
      if (branding) {
        // Create custom theme with organization branding
        const customTheme = createTheme({
          ...baseTheme,
          palette: {
            ...baseTheme.palette,
            primary: {
              main: branding.primary_color || baseTheme.palette.primary.main,
              light: branding.primary_color ? `${branding.primary_color}40` : baseTheme.palette.primary.light,
              dark: branding.primary_color ? `${branding.primary_color}CC` : baseTheme.palette.primary.dark,
              contrastText: '#fff',
            },
            secondary: {
              main: branding.secondary_color || baseTheme.palette.secondary.main,
              light: branding.secondary_color ? `${branding.secondary_color}40` : baseTheme.palette.secondary.light,
              dark: branding.secondary_color ? `${branding.secondary_color}CC` : baseTheme.palette.secondary.dark,
              contrastText: '#fff',
            },
          },
          components: {
            ...baseTheme.components,
            MuiAppBar: {
              styleOverrides: {
                root: {
                  ...baseTheme.components.MuiAppBar.styleOverrides.root,
                  backgroundColor: branding.primary_color || baseTheme.palette.primary.main,
                },
              },
            },
            MuiButton: {
              styleOverrides: {
                ...baseTheme.components.MuiButton.styleOverrides,
                containedPrimary: {
                  ...baseTheme.components.MuiButton.styleOverrides.containedPrimary,
                  backgroundColor: branding.primary_color || baseTheme.palette.primary.main,
                  boxShadow: branding.primary_color ? `0 4px 6px ${branding.primary_color}40` : baseTheme.components.MuiButton.styleOverrides.containedPrimary.boxShadow,
                },
                containedSecondary: {
                  ...baseTheme.components.MuiButton.styleOverrides.containedSecondary,
                  backgroundColor: branding.secondary_color || baseTheme.palette.secondary.main,
                  boxShadow: branding.secondary_color ? `0 4px 6px ${branding.secondary_color}40` : baseTheme.components.MuiButton.styleOverrides.containedSecondary.boxShadow,
                },
              },
            },
          },
        });
        
        setTheme(customTheme);
      } else {
        setTheme(baseTheme);
      }
    } catch (error) {
      console.error('Error loading branding:', error);
      setTheme(baseTheme);
    } finally {
      setLoading(false);
    }
  };

  const refreshBranding = () => {
    loadBranding();
  };

  useEffect(() => {
    loadBranding();
  }, [user?.organization_id]);

  const value = {
    brandingData,
    theme,
    loading,
    refreshBranding,
  };

  return (
    <BrandingThemeContext.Provider value={value}>
      <ThemeProvider theme={theme}>
        {children}
      </ThemeProvider>
    </BrandingThemeContext.Provider>
  );
};

export default BrandingThemeProvider;