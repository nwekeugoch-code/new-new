import React, { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Alert,
  CircularProgress,
  FormControlLabel,
  Checkbox,
  Grid
} from '@mui/material';
import reportService from '../../services/reportService';

const ReportTemplateForm = ({ onTemplateCreated }) => {
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [templateType, setTemplateType] = useState('standard');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [sections, setSections] = useState({
    executiveSummary: true,
    methodology: true,
    findings: true,
    recommendations: true,
    appendices: true,
    coverPage: true,
    tableOfContents: true
  });
  const [customHeader, setCustomHeader] = useState('');
  const [customFooter, setCustomFooter] = useState('');

  const handleSectionToggle = (section) => {
    setSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!templateName.trim()) {
      setError('Template name is required');
      return;
    }

    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const templateData = {
        name: templateName.trim(),
        description: templateDescription.trim(),
        type: templateType,
        sections,
        customHeader: customHeader.trim(),
        customFooter: customFooter.trim()
      };

      const response = await reportService.createReportTemplate(templateData);
      setSuccess('Report template created successfully!');
      
      // Reset form
      setTemplateName('');
      setTemplateDescription('');
      setTemplateType('standard');
      setSections({
        executiveSummary: true,
        methodology: true,
        findings: true,
        recommendations: true,
        appendices: true,
        coverPage: true,
        tableOfContents: true
      });
      setCustomHeader('');
      setCustomFooter('');
      
      // Notify parent component
      if (onTemplateCreated) {
        onTemplateCreated(response.data);
      }
    } catch (err) {
      setError('Failed to create template: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        Create Report Template
      </Typography>
      <Divider sx={{ mb: 3 }} />
      
      {(error || success) && (
        <Box mb={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
        </Box>
      )}

      <Box component="form" onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Template Name"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
          margin="normal"
          required
        />
        
        <TextField
          fullWidth
          label="Description"
          value={templateDescription}
          onChange={(e) => setTemplateDescription(e.target.value)}
          margin="normal"
          multiline
          rows={2}
        />
        
        <FormControl fullWidth margin="normal">
          <InputLabel>Template Type</InputLabel>
          <Select
            value={templateType}
            onChange={(e) => setTemplateType(e.target.value)}
            label="Template Type"
          >
            <MenuItem value="standard">Standard CQC Report</MenuItem>
            <MenuItem value="executive">Executive Summary</MenuItem>
            <MenuItem value="detailed">Detailed Assessment</MenuItem>
            <MenuItem value="custom">Custom Template</MenuItem>
          </Select>
        </FormControl>
        
        <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
          Include Sections:
        </Typography>
        
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.coverPage}
                  onChange={() => handleSectionToggle('coverPage')}
                />
              }
              label="Cover Page"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.tableOfContents}
                  onChange={() => handleSectionToggle('tableOfContents')}
                />
              }
              label="Table of Contents"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.executiveSummary}
                  onChange={() => handleSectionToggle('executiveSummary')}
                />
              }
              label="Executive Summary"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.methodology}
                  onChange={() => handleSectionToggle('methodology')}
                />
              }
              label="Methodology"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.findings}
                  onChange={() => handleSectionToggle('findings')}
                />
              }
              label="Findings"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.recommendations}
                  onChange={() => handleSectionToggle('recommendations')}
                />
              }
              label="Recommendations"
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={sections.appendices}
                  onChange={() => handleSectionToggle('appendices')}
                />
              }
              label="Appendices"
            />
          </Grid>
        </Grid>
        
        <Typography variant="subtitle2" sx={{ mt: 2, mb: 1 }}>
          Custom Elements (Optional):
        </Typography>
        
        <TextField
          fullWidth
          label="Custom Header"
          value={customHeader}
          onChange={(e) => setCustomHeader(e.target.value)}
          margin="normal"
          placeholder="Enter custom header text or HTML"
          multiline
          rows={2}
        />
        
        <TextField
          fullWidth
          label="Custom Footer"
          value={customFooter}
          onChange={(e) => setCustomFooter(e.target.value)}
          margin="normal"
          placeholder="Enter custom footer text or HTML"
          multiline
          rows={2}
        />
        
        <Button
          type="submit"
          variant="contained"
          color="primary"
          fullWidth
          disabled={loading}
          sx={{ mt: 3 }}
        >
          {loading ? (
            <>
              <CircularProgress size={24} sx={{ mr: 1 }} color="inherit" />
              Creating...
            </>
          ) : 'Create Template'}
        </Button>
      </Box>
    </Paper>
  );
};

export default ReportTemplateForm;