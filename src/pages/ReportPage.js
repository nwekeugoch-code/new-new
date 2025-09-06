import React, { useState, useEffect, useCallback } from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Divider,
  Chip,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControlLabel,
  Checkbox,
  Link
} from '@mui/material';
import {
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
  Delete as DeleteIcon,
  Download as DownloadIcon,
  Preview as PreviewIcon,
  Print as PrintIcon,
  Settings as SettingsIcon,
  Assessment as AssessmentIcon
} from '@mui/icons-material';
import ReportExportOptions from '../components/reports/ReportExportOptions';
import { reportService, scoringService } from '../services';
import { useAuth } from '../context/AuthContext';
import FeatureGuard from '../components/FeatureGuard';
// Subscription service removed

const ReportPage = () => {
  const { isAuthenticated, user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [reports, setReports] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState('');
  const [reportName, setReportName] = useState('');
  const [reportDescription, setReportDescription] = useState('');
  const [includeOptions, setIncludeOptions] = useState({
    evidence: true,
    scores: true,
    recommendations: true,
    teamMembers: true,
    charts: true
  });
  const [domains, setDomains] = useState([]);
  const [selectedDomains, setSelectedDomains] = useState([]);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const [previewReport, setPreviewReport] = useState(null);
  const [generatingReport, setGeneratingReport] = useState(false);
  const [exportOptionsOpen, setExportOptionsOpen] = useState(false);
  const [exportingReport, setExportingReport] = useState(false);
  const [reportToExport, setReportToExport] = useState(null);

  // Define callback functions before useEffect
  const fetchReports = useCallback(async () => {
    try {
      setLoading(true);
      const response = await reportService.getReports();
      setReports(response.data || []);
    } catch (err) {
      setError('Failed to fetch reports: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTemplates = useCallback(async () => {
    try {
      const response = await reportService.getReportTemplates();
      setTemplates(response.data || []);
    } catch (err) {
      setError('Failed to fetch report templates: ' + err.message);
    }
  }, []);

  const fetchDomains = useCallback(async () => {
    try {
      const response = await scoringService.getDomains();
      setDomains(response.data || []);
    } catch (err) {
      setError('Failed to fetch CQC domains: ' + err.message);
    }
  }, []);

  useEffect(() => {
    if (isAuthenticated) {
      fetchReports();
      fetchTemplates();
      fetchDomains();
    }
  }, [isAuthenticated, fetchReports, fetchTemplates, fetchDomains]);

  const handleGenerateReport = async () => {
    if (!reportName.trim()) {
      setError('Report name is required');
      return;
    }

    if (!selectedTemplate) {
      setError('Please select a report template');
      return;
    }

    setError('');
    setSuccess('');
    setGeneratingReport(true);

    try {
      const reportData = {
        name: reportName.trim(),
        description: reportDescription.trim(),
        templateId: selectedTemplate,
        options: includeOptions,
        domains: selectedDomains.length > 0 ? selectedDomains : undefined
      };

      const response = await reportService.generateReport(reportData);
      const newReport = response.data;
      
      // Refresh reports list
      const reportsResponse = await reportService.getReports();
      setReports(reportsResponse.data || []);
      
      setSuccess('Report generated successfully!');
      
      // Reset form
      setReportName('');
      setReportDescription('');
      setSelectedTemplate('');
      setSelectedDomains([]);
    } catch (err) {
      setError('Failed to generate report: ' + err.message);
    } finally {
      setGeneratingReport(false);
    }
  };

  const handleDeleteReport = async (reportId) => {
    try {
      await reportService.deleteReport(reportId);
      setReports(reports.filter(report => report.id !== reportId));
      setSuccess('Report deleted successfully');
      
      // Auto-hide success message after 3 seconds
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Failed to delete report: ' + err.message);
    }
  };

  const handleDownloadReport = async (reportId, format) => {
    try {
      const response = await reportService.downloadReport(reportId, format);
      // Process the download response
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report-${reportId}.${format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      setSuccess(`Report downloaded as ${format.toUpperCase()}`);
    } catch (err) {
      setError(`Failed to download report as ${format.toUpperCase()}: ${err.message}`);
    }
  };
  
  const handleExportClick = (report) => {
    setReportToExport(report);
    setExportOptionsOpen(true);
  };
  
  const handleExport = async (exportOptions) => {
    if (!reportToExport) return;
    
    setExportingReport(true);
    try {
      const response = await reportService.exportReport(reportToExport.id, exportOptions);
      
      // Process the export response
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report-${reportToExport.id}-${exportOptions.format}.${exportOptions.format}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      
      setSuccess(`Report exported as ${exportOptions.format.toUpperCase()} successfully`);
      setExportOptionsOpen(false);
    } catch (err) {
      setError(`Failed to export report: ${err.message}`);
    } finally {
      setExportingReport(false);
    }
  };

  const handlePreviewReport = async (reportId) => {
    try {
      const response = await reportService.getReportById(reportId);
      setPreviewReport(response.data);
      setPreviewDialogOpen(true);
    } catch (err) {
      setError('Failed to preview report: ' + err.message);
    }
  };

  const handleDomainToggle = (domainId) => {
    setSelectedDomains(prev => {
      if (prev.includes(domainId)) {
        return prev.filter(id => id !== domainId);
      } else {
        return [...prev, domainId];
      }
    });
  };

  const handleIncludeOptionChange = (option) => {
    setIncludeOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #cbd5e1 100%)',
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'radial-gradient(circle at 20% 80%, rgba(59, 130, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(139, 92, 246, 0.08) 0%, transparent 50%)',
          pointerEvents: 'none',
        },
      }}
    >
      <Container maxWidth="lg" sx={{ pt: 4, pb: 4, position: 'relative', zIndex: 1 }}>
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            mb: 4,
            animation: 'fadeInUp 0.6s ease-out',
            '@keyframes fadeInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(30px)',
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)',
              },
            },
          }}
        >
          <Typography 
            variant="h4" 
            sx={{
              color: '#1e293b',
              fontWeight: 700,
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            CQC Inspection Reports
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              component={RouterLink} 
              to="/assessment" 
              variant="contained" 
              startIcon={<AssessmentIcon />}
              sx={{
                background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-2px)',
                  boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                  background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                },
              }}
            >
              Go to Assessment
            </Button>
            <Button 
              component={RouterLink} 
              to="/report-templates" 
              variant="outlined" 
              sx={{
                borderColor: 'rgba(30, 41, 59, 0.3)',
                color: '#1e293b',
                px: 3,
                py: 1.5,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 600,
                transition: 'all 0.3s ease',
                '&:hover': {
                  borderColor: '#1e293b',
                  backgroundColor: 'rgba(30, 41, 59, 0.05)',
                  transform: 'translateY(-2px)',
                },
              }}
            >
              Manage Templates
            </Button>
          </Box>
        </Box>
      
        {(error || success) && (
          <Box 
            mb={3}
            sx={{
              animation: 'slideInDown 0.4s ease-out',
              '@keyframes slideInDown': {
                '0%': {
                  opacity: 0,
                  transform: 'translateY(-20px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateY(0)',
                },
              },
            }}
          >
            {error && (
              <Alert 
                severity="error" 
                sx={{
                  backgroundColor: 'rgba(239, 68, 68, 0.1)',
                  border: '1px solid rgba(239, 68, 68, 0.3)',
                  color: '#dc2626',
                  borderRadius: 2,
                  '& .MuiAlert-icon': {
                    color: '#dc2626',
                  },
                }}
              >
                {error}
              </Alert>
            )}
            {success && (
              <Alert 
                severity="success" 
                sx={{
                  backgroundColor: 'rgba(34, 197, 94, 0.1)',
                  border: '1px solid rgba(34, 197, 94, 0.3)',
                  color: '#16a34a',
                  borderRadius: 2,
                  '& .MuiAlert-icon': {
                    color: '#16a34a',
                  },
                }}
              >
                {success}
              </Alert>
            )}
          </Box>
        )}

        <Grid container spacing={4}>
          {/* Report Generation Form */}
          <Grid item xs={12} md={5}>
            <Paper 
              elevation={0} 
              sx={{ 
                p: 4, 
                height: 'fit-content',
                background: 'rgba(255, 255, 255, 0.9)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                animation: 'slideInLeft 0.6s ease-out',
                '@keyframes slideInLeft': {
                  '0%': {
                    opacity: 0,
                    transform: 'translateX(-30px)',
                  },
                  '100%': {
                    opacity: 1,
                    transform: 'translateX(0)',
                  },
                },
              }}
            >
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 600,
                mb: 2,
              }}
            >
              Generate New Report
            </Typography>
            <Typography variant="body2" sx={{ color: '#64748b', mb: 2 }}>
              Create comprehensive CQC inspection reports from your assessment data.
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Button 
                component={RouterLink} 
                to="/assessment" 
                variant="outlined" 
                size="small"
                startIcon={<AssessmentIcon />}
                fullWidth
              >
                Complete Assessment First
              </Button>
            </Box>
            <Divider 
              sx={{ 
                mb: 3,
                borderColor: 'rgba(226, 232, 240, 0.8)',
              }} 
            />
            
            <Box component="form">
              <TextField
                 fullWidth
                 label="Report Name"
                 value={reportName}
                 onChange={(e) => setReportName(e.target.value)}
                 margin="normal"
                 required
                 sx={{
                   '& .MuiOutlinedInput-root': {
                     backgroundColor: 'rgba(255, 255, 255, 0.8)',
                     borderRadius: 2,
                     '& fieldset': {
                       borderColor: 'rgba(226, 232, 240, 0.8)',
                     },
                     '&:hover fieldset': {
                       borderColor: 'rgba(148, 163, 184, 0.8)',
                     },
                     '&.Mui-focused fieldset': {
                       borderColor: '#667eea',
                     },
                   },
                   '& .MuiInputLabel-root': {
                     color: '#64748b',
                   },
                   '& .MuiOutlinedInput-input': {
                     color: '#1e293b',
                   },
                 }}
               />
               <TextField
                 fullWidth
                 label="Description"
                 value={reportDescription}
                 onChange={(e) => setReportDescription(e.target.value)}
                 margin="normal"
                 multiline
                 rows={3}
                 sx={{
                   '& .MuiOutlinedInput-root': {
                     backgroundColor: 'rgba(255, 255, 255, 0.8)',
                     borderRadius: 2,
                     '& fieldset': {
                       borderColor: 'rgba(226, 232, 240, 0.8)',
                     },
                     '&:hover fieldset': {
                       borderColor: 'rgba(148, 163, 184, 0.8)',
                     },
                     '&.Mui-focused fieldset': {
                       borderColor: '#667eea',
                     },
                   },
                   '& .MuiInputLabel-root': {
                     color: '#64748b',
                   },
                   '& .MuiOutlinedInput-input': {
                     color: '#1e293b',
                   },
                 }}
               />
              
              <FormControl 
                 fullWidth 
                 margin="normal"
                 sx={{
                   '& .MuiOutlinedInput-root': {
                     backgroundColor: 'rgba(255, 255, 255, 0.8)',
                     borderRadius: 2,
                     '& fieldset': {
                       borderColor: 'rgba(226, 232, 240, 0.8)',
                     },
                     '&:hover fieldset': {
                       borderColor: 'rgba(148, 163, 184, 0.8)',
                     },
                     '&.Mui-focused fieldset': {
                       borderColor: '#667eea',
                     },
                   },
                   '& .MuiInputLabel-root': {
                     color: '#64748b',
                   },
                   '& .MuiSelect-select': {
                     color: '#1e293b',
                   },
                   '& .MuiSvgIcon-root': {
                     color: '#64748b',
                   },
                 }}
               >
                 <InputLabel>Report Template</InputLabel>
                 <Select
                   value={selectedTemplate}
                   onChange={(e) => setSelectedTemplate(e.target.value)}
                   label="Report Template"
                   MenuProps={{
                     PaperProps: {
                       sx: {
                         backgroundColor: 'rgba(255, 255, 255, 0.95)',
                         backdropFilter: 'blur(20px)',
                         border: '1px solid rgba(226, 232, 240, 0.8)',
                         borderRadius: 2,
                         boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                         '& .MuiMenuItem-root': {
                           color: '#1e293b',
                           '&:hover': {
                             backgroundColor: 'rgba(59, 130, 246, 0.1)',
                           },
                           '&.Mui-selected': {
                             backgroundColor: 'rgba(102, 126, 234, 0.15)',
                           },
                         },
                       },
                     },
                   }}
                 >
                  {templates.map((template) => (
                    <MenuItem key={template.id} value={template.id}>
                      {template.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mt: 2, 
                  mb: 1,
                  color: '#1e293b',
                  fontWeight: 600,
                }}
              >
                Include in Report:
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={includeOptions.evidence}
                      onChange={() => handleIncludeOptionChange('evidence')}
                      sx={{
                        color: '#64748b',
                        '&.Mui-checked': {
                          color: '#667eea',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    />
                  }
                  label="Evidence"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: '#374151',
                      fontSize: '0.9rem',
                    },
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={includeOptions.scores}
                      onChange={() => handleIncludeOptionChange('scores')}
                      sx={{
                        color: '#64748b',
                        '&.Mui-checked': {
                          color: '#667eea',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(59, 130, 246, 0.1)',
                        },
                      }}
                    />
                  }
                  label="Scores"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: '#374151',
                      fontSize: '0.9rem',
                    },
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={includeOptions.recommendations}
                      onChange={() => handleIncludeOptionChange('recommendations')}
                      sx={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-checked': {
                          color: '#667eea',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    />
                  }
                  label="Recommendations"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: '0.9rem',
                    },
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={includeOptions.teamMembers}
                      onChange={() => handleIncludeOptionChange('teamMembers')}
                      sx={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-checked': {
                          color: '#667eea',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    />
                  }
                  label="Team Members"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: '0.9rem',
                    },
                  }}
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={includeOptions.charts}
                      onChange={() => handleIncludeOptionChange('charts')}
                      sx={{
                        color: 'rgba(255, 255, 255, 0.7)',
                        '&.Mui-checked': {
                          color: '#667eea',
                        },
                        '&:hover': {
                          backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        },
                      }}
                    />
                  }
                  label="Charts & Graphs"
                  sx={{
                    '& .MuiFormControlLabel-label': {
                      color: 'rgba(255, 255, 255, 0.8)',
                      fontSize: '0.9rem',
                    },
                  }}
                />
              </Box>
              
              <Typography 
                variant="subtitle2" 
                sx={{ 
                  mt: 2, 
                  mb: 1,
                  color: '#1e293b',
                  fontWeight: 600,
                }}
              >
                Filter by CQC Domains (Optional):
              </Typography>
              
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 2 }}>
                {domains.map((domain) => (
                  <Chip
                    key={domain.id}
                    label={domain.name}
                    onClick={() => handleDomainToggle(domain.id)}
                    sx={{
                      backgroundColor: selectedDomains.includes(domain.id) 
                        ? 'rgba(102, 126, 234, 0.15)' 
                        : 'rgba(226, 232, 240, 0.5)',
                      color: selectedDomains.includes(domain.id) 
                        ? '#667eea' 
                        : '#64748b',
                      border: selectedDomains.includes(domain.id) 
                        ? '1px solid #667eea' 
                        : '1px solid rgba(226, 232, 240, 0.8)',
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        backgroundColor: selectedDomains.includes(domain.id) 
                          ? 'rgba(102, 126, 234, 0.25)' 
                          : 'rgba(59, 130, 246, 0.1)',
                        transform: 'translateY(-1px)',
                      },
                    }}
                  />
                ))}
              </Box>
              
              <Button
                variant="contained"
                fullWidth
                onClick={handleGenerateReport}
                disabled={generatingReport}
                sx={{ 
                  mt: 2,
                  background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
                  color: 'white',
                  py: 1.5,
                  borderRadius: 2,
                  textTransform: 'none',
                  fontWeight: 600,
                  boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-2px)',
                    boxShadow: '0 8px 25px rgba(102, 126, 234, 0.6)',
                    background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
                  },
                  '&:disabled': {
                    background: 'rgba(148, 163, 184, 0.3)',
                    color: 'rgba(148, 163, 184, 0.7)',
                    transform: 'none',
                    boxShadow: 'none',
                  },
                }}
              >
                {generatingReport ? (
                  <>
                    <CircularProgress size={24} sx={{ mr: 1, color: 'rgba(255, 255, 255, 0.7)' }} />
                    Generating...
                  </>
                ) : 'Generate Report'}
              </Button>
            </Box>
          </Paper>
        </Grid>
        
        {/* Reports List */}
        <Grid item xs={12} md={7}>
          <Paper 
            elevation={0} 
            sx={{ 
              p: 4,
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(226, 232, 240, 0.8)',
              borderRadius: 3,
              boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
              animation: 'slideInRight 0.6s ease-out',
              '@keyframes slideInRight': {
                '0%': {
                  opacity: 0,
                  transform: 'translateX(30px)',
                },
                '100%': {
                  opacity: 1,
                  transform: 'translateX(0)',
                },
              },
            }}
          >
            <Typography 
              variant="h6" 
              gutterBottom
              sx={{
                color: '#1e293b',
                fontWeight: 600,
                mb: 2,
              }}
            >
              Your Reports
            </Typography>
            <Divider 
              sx={{ 
                mb: 3,
                borderColor: 'rgba(226, 232, 240, 0.8)',
              }} 
            />
            
            {loading ? (
              <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                <CircularProgress sx={{ color: '#667eea' }} />
              </Box>
            ) : reports.length > 0 ? (
              <List>
                {reports.map((report) => (
                  <React.Fragment key={report.id}>
                    <ListItem 
                      alignItems="flex-start"
                      sx={{
                        '&:hover': {
                          backgroundColor: 'rgba(59, 130, 246, 0.05)',
                          borderRadius: 2,
                        },
                      }}
                    >
                      <ListItemText
                        primary={
                          <Typography 
                            variant="h6" 
                            sx={{ 
                              color: '#1e293b',
                              fontWeight: 600,
                              mb: 0.5,
                            }}
                          >
                            {report.name}
                          </Typography>
                        }
                        secondary={
                          <>
                            <Typography 
                              component="span" 
                              variant="body2" 
                              sx={{
                                color: '#64748b',
                                display: 'block',
                                mb: 0.5,
                              }}
                            >
                              {report.description}
                            </Typography>
                            <Typography 
                              variant="caption" 
                              display="block" 
                              sx={{
                                color: '#94a3b8',
                              }}
                            >
                              Created: {formatDate(report.createdAt)}
                            </Typography>
                          </>
                        }
                      />
                      <ListItemSecondaryAction>
                        <IconButton 
                          edge="end" 
                          aria-label="preview" 
                          onClick={() => handlePreviewReport(report.id)}
                          sx={{
                            color: '#64748b',
                            '&:hover': {
                              color: '#667eea',
                              backgroundColor: 'rgba(102, 126, 234, 0.1)',
                            },
                          }}
                        >
                          <PreviewIcon />
                        </IconButton>
                        <IconButton 
                          edge="end" 
                          aria-label="export options" 
                          onClick={() => handleExportClick(report)}
                          sx={{
                            color: '#64748b',
                            '&:hover': {
                              color: '#667eea',
                              backgroundColor: 'rgba(102, 126, 234, 0.1)',
                            },
                          }}
                        >
                          <SettingsIcon />
                        </IconButton>
                        <IconButton 
                          edge="end" 
                          aria-label="download pdf" 
                          onClick={() => handleDownloadReport(report.id, 'pdf')}
                          sx={{
                            color: '#64748b',
                            '&:hover': {
                              color: '#ff6b6b',
                              backgroundColor: 'rgba(255, 107, 107, 0.1)',
                            },
                          }}
                        >
                          <PdfIcon />
                        </IconButton>
                        <IconButton 
                          edge="end" 
                          aria-label="download excel" 
                          onClick={() => handleDownloadReport(report.id, 'excel')}
                          sx={{
                            color: '#64748b',
                            '&:hover': {
                              color: '#4caf50',
                              backgroundColor: 'rgba(76, 175, 80, 0.1)',
                            },
                          }}
                        >
                          <ExcelIcon />
                        </IconButton>
                        <IconButton 
                          edge="end" 
                          aria-label="delete" 
                          onClick={() => handleDeleteReport(report.id)}
                          sx={{
                            color: '#64748b',
                            '&:hover': {
                              color: '#f44336',
                              backgroundColor: 'rgba(244, 67, 54, 0.1)',
                            },
                          }}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </ListItemSecondaryAction>
                    </ListItem>
                    <Divider 
                      variant="inset" 
                      component="li" 
                      sx={{
                        borderColor: 'rgba(226, 232, 240, 0.8)',
                      }}
                    />
                  </React.Fragment>
                ))}
              </List>
            ) : (
              <Box sx={{ p: 3, textAlign: 'center' }}>
                <Typography 
                  sx={{
                    color: '#94a3b8',
                    fontSize: '1.1rem',
                  }}
                >
                  No reports generated yet. Create your first report using the form.
                </Typography>
              </Box>
            )}
          </Paper>
        </Grid>
      </Grid>
      
      {/* Export Options Dialog */}
      <Dialog
        open={exportOptionsOpen}
        onClose={() => setExportOptionsOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#1e293b' }}>Export Report: {reportToExport?.name}</DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(226, 232, 240, 0.8)' }}>
          <ReportExportOptions 
            onExport={handleExport} 
            loading={exportingReport} 
          />
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setExportOptionsOpen(false)}
            sx={{ color: '#64748b' }}
          >
            Cancel
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Report Preview Dialog */}
      <Dialog
        open={previewDialogOpen}
        onClose={() => setPreviewDialogOpen(false)}
        maxWidth="md"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(226, 232, 240, 0.8)',
            borderRadius: 3,
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
          },
        }}
      >
        <DialogTitle sx={{ color: '#1e293b' }}>
          Report Preview: {previewReport?.name}
          <IconButton
            aria-label="print"
            onClick={() => window.print()}
            sx={{ 
              position: 'absolute', 
              right: 48, 
              top: 8,
              color: '#64748b',
              '&:hover': {
                color: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
              },
            }}
          >
            <PrintIcon />
          </IconButton>
          <IconButton
            aria-label="close"
            onClick={() => setPreviewDialogOpen(false)}
            sx={{ 
              position: 'absolute', 
              right: 8, 
              top: 8,
              color: '#64748b',
              '&:hover': {
                color: '#667eea',
                backgroundColor: 'rgba(102, 126, 234, 0.1)',
              },
            }}
          >
            <DownloadIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: 'rgba(226, 232, 240, 0.8)' }}>
          {previewReport ? (
            <Box sx={{ p: 2 }}>
              <Typography 
                variant="h5" 
                gutterBottom
                sx={{
                  color: '#1e293b',
                  fontWeight: 600,
                  mb: 2,
                }}
              >
                {previewReport.name}
              </Typography>
              
              {previewReport.description && (
                <Typography 
                  variant="body1" 
                  paragraph
                  sx={{
                    color: '#64748b',
                    mb: 1,
                  }}
                >
                  {previewReport.description}
                </Typography>
              )}
              
              <Typography 
                variant="caption" 
                display="block" 
                paragraph
                sx={{
                  color: '#94a3b8',
                  mb: 2,
                }}
              >
                Generated on {formatDate(previewReport.createdAt)} by {previewReport.createdBy?.name || 'System'}
              </Typography>
              
              <Divider 
                sx={{ 
                  my: 2,
                  borderColor: 'rgba(226, 232, 240, 0.8)',
                }} 
              />
              
              {/* This would be replaced with actual report content */}
              <Typography 
                variant="body1"
                sx={{
                  color: '#64748b',
                  lineHeight: 1.6,
                }}
              >
                This is a preview of the report content. In a real implementation, this would show the
                formatted report with all selected sections, evidence, scores, and other content.
              </Typography>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress sx={{ color: '#667eea' }} />
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button 
            onClick={() => setPreviewDialogOpen(false)}
            sx={{ color: '#64748b' }}
          >
            Close
          </Button>
          <Button 
            variant="contained" 
            startIcon={<PdfIcon />}
            onClick={() => {
              if (previewReport) {
                handleDownloadReport(previewReport.id, 'pdf');
                setPreviewDialogOpen(false);
              }
            }}
            sx={{
              background: 'linear-gradient(45deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              '&:hover': {
                background: 'linear-gradient(45deg, #764ba2 0%, #667eea 100%)',
              },
            }}
          >
            Download PDF
          </Button>
        </DialogActions>
      </Dialog>
      </Container>
    </Box>
  );
};

export default ReportPage;