import React from 'react';
import {
  Alert,
  AlertTitle,
  Box,
  Typography,
  Link,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Info as InfoIcon
} from '@mui/icons-material';

function ConfigurationBanner() {
  // Check if Supabase is configured
  const supabaseUrl = process.env.REACT_APP_SUPABASE_URL;
  const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY;
  
  const isConfigured = supabaseUrl && 
                      supabaseKey && 
                      !supabaseUrl.includes('your-project-id') && 
                      !supabaseKey.includes('your-anon-key');

  if (isConfigured) {
    return null; // Don't show banner if properly configured
  }

  return (
    <Box sx={{ mb: 3 }}>
      <Alert severity="warning" icon={<InfoIcon />}>
        <AlertTitle>Configuration Required</AlertTitle>
        <Typography variant="body2" sx={{ mb: 2 }}>
          This application requires Supabase configuration to enable authentication and data storage.
        </Typography>
        
        <Accordion sx={{ mt: 1 }}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="body2" fontWeight="medium">
              Quick Setup Instructions
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Box sx={{ pl: 1 }}>
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>1. Create a Supabase Project:</strong>
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, pl: 2 }}>
                • Go to{' '}
                <Link href="https://supabase.com" target="_blank" rel="noopener">
                  supabase.com
                </Link>{' '}
                and create a new project
                <br />
                • Note your Project URL and anon public key from Settings → API
              </Typography>
              
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>2. Update Environment Variables:</strong>
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, pl: 2 }}>
                • Edit the <code>.env</code> file in the project root
                <br />
                • Replace placeholder values with your actual Supabase credentials
                <br />
                • Restart the development server
              </Typography>
              
              <Typography variant="body2" sx={{ mb: 1 }}>
                <strong>3. Set Up Database:</strong>
              </Typography>
              <Typography variant="body2" sx={{ pl: 2 }}>
                • Follow the instructions in <code>SUPABASE_SETUP.md</code>
                <br />
                • Run the provided SQL scripts to create tables and seed data
              </Typography>
            </Box>
          </AccordionDetails>
        </Accordion>
        
        <Typography variant="body2" sx={{ mt: 2, fontStyle: 'italic' }}>
          For detailed setup instructions, see the <code>SUPABASE_SETUP.md</code> file in the project root.
        </Typography>
      </Alert>
    </Box>
  );
}

export default ConfigurationBanner;