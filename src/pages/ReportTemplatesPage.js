import React, { useState } from 'react';
import { Container, Grid, Typography, Box, Tabs, Tab } from '@mui/material';
import ReportTemplateForm from '../components/reports/ReportTemplateForm';
import ReportTemplateList from '../components/reports/ReportTemplateList';
import { useAuth } from '../context/AuthContext';

const ReportTemplatesPage = () => {
  const { isAuthenticated } = useAuth();
  const [tabValue, setTabValue] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleTemplateCreated = () => {
    // Switch to the templates list tab and refresh the list
    setTabValue(1);
    setRefreshKey(prevKey => prevKey + 1);
  };

  const handleTemplateUpdated = () => {
    // Refresh the list
    setRefreshKey(prevKey => prevKey + 1);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom>
        Report Templates
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Create and manage templates for generating CQC inspection reports.
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={handleTabChange} aria-label="report template tabs">
          <Tab label="Create Template" />
          <Tab label="Manage Templates" />
        </Tabs>
      </Box>

      <Box sx={{ mt: 2 }}>
        {tabValue === 0 && (
          <ReportTemplateForm onTemplateCreated={handleTemplateCreated} />
        )}
        {tabValue === 1 && (
          <ReportTemplateList 
            key={refreshKey} 
            onTemplateUpdated={handleTemplateUpdated} 
          />
        )}
      </Box>
    </Container>
  );
};

export default ReportTemplatesPage;