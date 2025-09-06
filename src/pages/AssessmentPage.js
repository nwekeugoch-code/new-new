import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Tabs,
  Tab,
  Card,
  CardContent,
  Button,
  ButtonGroup,
  TextField,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Chip,
  LinearProgress,
  Grid,
  Paper,
  List,
  ListItem,
  ListItemText,
  Divider,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Checkbox,
  FormControlLabel,
  CircularProgress
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon,
  Assessment as AssessmentIcon,
  AttachFile as AttachFileIcon,
  Visibility as VisibilityIcon,
  CloudUpload as CloudUploadIcon,
  Summarize as SummarizeIcon,
  Download as DownloadIcon,
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
  Note as NoteIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Psychology as PsychologyIcon,
  Lightbulb as LightbulbIcon,
  AutoAwesome as AutoAwesomeIcon
} from '@mui/icons-material';
import { evidenceService } from '../services';
import FileUpload from '../components/FileUpload';
import UsageGuard from '../components/UsageGuard';
import { qualityStatements } from '../data/qualityStatements';

function TabPanel({ children, value, index, ...other }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const ratingOptions = [
  { value: 'outstanding', label: 'Outstanding', color: '#4caf50' },
  { value: 'good', label: 'Good', color: '#8bc34a' },
  { value: 'requires-improvement', label: 'Requires Improvement', color: '#ff9800' },
  { value: 'inadequate', label: 'Inadequate', color: '#f44336' }
];

export default function AssessmentPage() {
  const [tabValue, setTabValue] = useState(0);
  const [ratings, setRatings] = useState({});
  const [evidenceSummaries, setEvidenceSummaries] = useState({});
  const [expandedStatements, setExpandedStatements] = useState({});
  const [evidenceDialogOpen, setEvidenceDialogOpen] = useState(false);
  const [selectedStatement, setSelectedStatement] = useState(null);
  const [evidence, setEvidence] = useState([]);
  const [loading, setLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [evidenceNotes, setEvidenceNotes] = useState({});
  const [editingNote, setEditingNote] = useState(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [aiSuggestions, setAiSuggestions] = useState({});
  const [loadingSuggestions, setLoadingSuggestions] = useState({});
  const [suggestionsExpanded, setSuggestionsExpanded] = useState({});

  const domains = Object.keys(qualityStatements);

  useEffect(() => {
    loadEvidence();
  }, []);

  const loadEvidence = async () => {
    try {
      setLoading(true);
      const data = await evidenceService.getEvidence();
      setEvidence(data);
    } catch (error) {
      console.error('Error loading evidence:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleRatingChange = (statementId, rating) => {
    setRatings(prev => ({
      ...prev,
      [statementId]: rating
    }));
  };

  const handleEvidenceSummaryChange = (statementId, summary) => {
    setEvidenceSummaries(prev => ({
      ...prev,
      [statementId]: summary
    }));
  };

  const handleStatementExpand = (statementId) => {
    setExpandedStatements(prev => ({
      ...prev,
      [statementId]: !prev[statementId]
    }));
  };

  const handleViewEvidence = async (statement) => {
    setSelectedStatement(statement);
    setEvidenceDialogOpen(true);
  };

  const handleCloseEvidenceDialog = () => {
    setEvidenceDialogOpen(false);
    setSelectedStatement(null);
  };

  const handleFileUpload = async (statementId, files) => {
    try {
      setUploadProgress(prev => ({ ...prev, [statementId]: 0 }));
      
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const formData = new FormData();
        formData.append('file', file);
        formData.append('statement_id', statementId);
        formData.append('title', file.name);
        formData.append('description', `Evidence file for statement ${statementId}`);
        
        await evidenceService.uploadEvidence(formData, (progress) => {
          setUploadProgress(prev => ({ 
            ...prev, 
            [statementId]: Math.round((i + progress / 100) / files.length * 100)
          }));
        });
      }
      
      await loadEvidence();
      setUploadProgress(prev => ({ ...prev, [statementId]: undefined }));
    } catch (error) {
      console.error('Error uploading files:', error);
      setUploadProgress(prev => ({ ...prev, [statementId]: undefined }));
    }
  };

  const getStatementEvidence = (statementId) => {
    return evidence.filter(item => item.statement_id === statementId);
  };

  const getCompletionPercentage = (domain) => {
    const statements = qualityStatements[domain].statements;
    const completedStatements = statements.filter(statement => {
      const hasRating = ratings[statement.id];
      const hasEvidence = getStatementEvidence(statement.id).length > 0;
      const hasSummary = evidenceSummaries[statement.id]?.trim();
      return hasRating && (hasEvidence || hasSummary);
    });
    return Math.round((completedStatements.length / statements.length) * 100);
  };

  const getRatingColor = (rating) => {
    const option = ratingOptions.find(opt => opt.value === rating);
    return option ? option.color : '#gray';
  };

  const generateAISuggestions = async (statementId) => {
    try {
      setLoadingSuggestions(prev => ({ ...prev, [statementId]: true }));
      
      // Simulate AI suggestions generation
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const suggestions = [
        "Consider implementing regular staff training sessions on this topic",
        "Document current processes and identify areas for improvement",
        "Establish clear metrics and monitoring procedures",
        "Engage with service users to gather feedback and insights"
      ];
      
      setAiSuggestions(prev => ({
        ...prev,
        [statementId]: suggestions
      }));
    } catch (error) {
      console.error('Error generating AI suggestions:', error);
    } finally {
      setLoadingSuggestions(prev => ({ ...prev, [statementId]: false }));
    }
  };

  const addNote = (statementId) => {
    if (newNoteText.trim()) {
      setEvidenceNotes(prev => ({
        ...prev,
        [statementId]: [...(prev[statementId] || []), {
          id: Date.now(),
          text: newNoteText,
          timestamp: new Date().toISOString()
        }]
      }));
      setNewNoteText('');
    }
  };

  const deleteNote = (statementId, noteId) => {
    setEvidenceNotes(prev => ({
      ...prev,
      [statementId]: prev[statementId]?.filter(note => note.id !== noteId) || []
    }));
  };

  const toggleSuggestionsExpanded = (statementId) => {
    setSuggestionsExpanded(prev => ({
      ...prev,
      [statementId]: !prev[statementId]
    }));
  };

  return (
    <UsageGuard>
      <Box
        sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 50%, #f1f5f9 100%)',
          position: 'relative',
        }}
      >
        <Container 
          maxWidth="lg" 
          sx={{ 
            py: 4,
            position: 'relative',
            zIndex: 1,
          }}
        >
          <Box sx={{ 
            mb: 4, 
            textAlign: 'center',
            position: 'relative',
            zIndex: 1,
            '@keyframes slideInUp': {
              '0%': {
                opacity: 0,
                transform: 'translateY(30px)'
              },
              '100%': {
                opacity: 1,
                transform: 'translateY(0)'
              }
            },
            animation: 'slideInUp 0.6s ease-out'
          }}>
            <Typography 
              variant="h4" 
              component="h1" 
              sx={{ 
                mb: 1, 
                fontWeight: 'bold', 
                color: '#1e293b',
                textShadow: 'none'
              }}
            >
              CQC Assessment
            </Typography>
            <Typography 
              variant="subtitle1" 
              sx={{
                color: '#64748b',
                textShadow: 'none'
              }}
            >
              Complete your quality assessment with evidence and ratings
            </Typography>
          </Box>

          {/* Domain Cards Grid */}
          <Grid container spacing={3} sx={{ mb: 4 }}>
            {domains.map((domain, index) => {
              const completion = getCompletionPercentage(domain);
              const domainData = qualityStatements[domain];
              const isSelected = tabValue === index;
              
              return (
                <Grid item xs={12} key={domain}>
                  <Card
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                      border: '1px solid #e2e8f0',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                      transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                    }}
                  >
                    {/* Domain Header - Clickable */}
                    <CardContent 
                      onClick={() => handleTabChange(null, index)}
                      sx={{ 
                        p: 3, 
                        cursor: 'pointer',
                        background: isSelected 
                          ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)'
                          : 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                        '&:hover': {
                          background: isSelected 
                            ? 'linear-gradient(135deg, #2563eb 0%, #1e40af 100%)'
                            : 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
                        }
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
                          <AssessmentIcon 
                            sx={{ 
                              fontSize: 32, 
                              color: isSelected ? 'white' : '#3b82f6',
                              mr: 2
                            }} 
                          />
                          <Box>
                            <Typography 
                              variant="h6" 
                              sx={{ 
                                fontWeight: 'bold',
                                color: isSelected ? 'white' : '#1e293b',
                                fontSize: '1.2rem',
                                mb: 0.5
                              }}
                            >
                              {domainData.name}
                            </Typography>
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                color: isSelected ? 'rgba(255,255,255,0.9)' : '#64748b',
                                lineHeight: 1.4
                              }}
                            >
                              {domainData.question}
                            </Typography>
                          </Box>
                        </Box>
                        
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ textAlign: 'right' }}>
                            <Typography 
                              variant="caption" 
                              sx={{ 
                                fontWeight: 'bold',
                                color: isSelected ? 'rgba(255,255,255,0.9)' : '#64748b',
                                display: 'block'
                              }}
                            >
                              Progress: {completion}%
                            </Typography>
                            <LinearProgress
                              variant="determinate"
                              value={completion}
                              sx={{
                                width: 100,
                                height: 6,
                                borderRadius: 3,
                                backgroundColor: isSelected ? 'rgba(255,255,255,0.2)' : '#e2e8f0',
                                '& .MuiLinearProgress-bar': {
                                  backgroundColor: isSelected ? 'white' : '#3b82f6',
                                  borderRadius: 3
                                }
                              }}
                            />
                          </Box>
                          <ExpandMoreIcon 
                            sx={{ 
                              color: isSelected ? 'white' : '#64748b',
                              transform: isSelected ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.3s ease'
                            }} 
                          />
                        </Box>
                      </Box>
                    </CardContent>
                    
                    {/* Expanded Content - Quality Statements */}
                    {isSelected && (
                      <Box sx={{ 
                        borderTop: '1px solid #e2e8f0',
                        background: '#ffffff'
                      }}>
                        <Box sx={{ p: 3 }}>
                          <Typography 
                            variant="body1" 
                            sx={{ 
                              color: '#475569',
                              lineHeight: 1.6,
                              mb: 3
                            }}
                          >
                            {domainData.summary}
                          </Typography>
                          
                          {/* Quality Statements within the card */}
                          {domainData.statements.map((statement) => {
                            const statementEvidence = getStatementEvidence(statement.id);
                            const isExpanded = expandedStatements[statement.id];
                            const currentRating = ratings[statement.id];
                            const currentSummary = evidenceSummaries[statement.id];
                            const currentUploadProgress = uploadProgress[statement.id];

                            return (
                              <Card key={statement.id} sx={{ mb: 3, border: '1px solid #e2e8f0' }}>
                                <Accordion 
                                  expanded={isExpanded}
                                  onChange={() => handleStatementExpand(statement.id)}
                                  sx={{ boxShadow: 'none' }}
                                >
                                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', width: '100%', mr: 2 }}>
                                      <Box sx={{ flexGrow: 1 }}>
                          <Chip
                            label={`${statement.id}: ${statement.topic}`}
                            size="small"
                            sx={{
                              mb: 2,
                              backgroundColor: '#f1f5f9',
                              color: '#3b82f6',
                              fontWeight: 'medium',
                              fontSize: '0.75rem'
                            }}
                          />
                          <Typography 
                            variant="h6" 
                            sx={{ 
                              fontWeight: 'medium', 
                              color: '#1e293b',
                              fontSize: '1.1rem',
                              lineHeight: 1.4
                            }}
                          >
                            {statement.statement}
                          </Typography>
                        </Box>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        {currentRating && (
                                          <Chip
                                            label={ratingOptions.find(opt => opt.value === currentRating)?.label}
                                            sx={{
                                              backgroundColor: getRatingColor(currentRating),
                                              color: 'white',
                                              fontWeight: 'bold'
                                            }}
                                            size="small"
                                          />
                                        )}
                                        {statementEvidence.length > 0 && (
                                          <Chip
                                            icon={<AttachFileIcon />}
                                            label={statementEvidence.length}
                                            size="small"
                                            variant="outlined"
                                          />
                                        )}
                                      </Box>
                                    </Box>
                                  </AccordionSummary>
                                  <AccordionDetails>
                                    <Box sx={{ p: 2 }}>
                                      {/* Evidence Guidance Section */}
                                      {statement.keyEvidenceToCollect && (
                                        <Box sx={{ mb: 4 }}>
                                          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#1e293b' }}>
                                            <LightbulbIcon color="primary" />
                                            Key Evidence to Collect
                                          </Typography>
                                          <Grid container spacing={2}>
                                            {Object.entries(statement.keyEvidenceToCollect).map(([category, items]) => (
                                              <Grid item xs={12} sm={6} md={3} key={category}>
                                                <Paper sx={{ p: 2, height: '100%', backgroundColor: '#f8fafc' }}>
                                                  <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, color: '#3b82f6', textTransform: 'capitalize' }}>
                                                    {category.replace(/([A-Z])/g, ' $1').trim()}
                                                  </Typography>
                                                  <List dense>
                                                    {items.map((item, index) => (
                                                      <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                                                        <ListItemText 
                                                          primary={item} 
                                                          primaryTypographyProps={{ 
                                                            variant: 'body2', 
                                                            sx: { fontSize: '0.875rem', lineHeight: 1.4 } 
                                                          }}
                                                        />
                                                      </ListItem>
                                                    ))}
                                                  </List>
                                                </Paper>
                                              </Grid>
                                            ))}
                                          </Grid>
                                        </Box>
                                      )}

                                      {/* Rating Section */}
                                      <Box sx={{ mb: 4 }}>
                                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                          <CheckCircleIcon color="primary" />
                                          Rate this Quality Statement
                                        </Typography>
                                        <ButtonGroup variant="outlined" sx={{ mb: 2 }}>
                                          {ratingOptions.map((option) => (
                                            <Button
                                              key={option.value}
                                              onClick={() => handleRatingChange(statement.id, option.value)}
                                              variant={currentRating === option.value ? 'contained' : 'outlined'}
                                              sx={{
                                                backgroundColor: currentRating === option.value ? option.color : 'transparent',
                                                borderColor: option.color,
                                                color: currentRating === option.value ? 'white' : option.color,
                                                '&:hover': {
                                                  backgroundColor: option.color,
                                                  color: 'white'
                                                }
                                              }}
                                            >
                                              {option.label}
                                            </Button>
                                          ))}
                                        </ButtonGroup>
                                      </Box>

                                      {/* Evidence Summary Section */}
                                      <Box sx={{ mb: 4 }}>
                                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                          <SummarizeIcon color="primary" />
                                          Evidence Summary
                                        </Typography>
                                        <TextField
                                          fullWidth
                                          multiline
                                          rows={4}
                                          placeholder="Summarize your evidence for this quality statement..."
                                          value={currentSummary || ''}
                                          onChange={(e) => handleEvidenceSummaryChange(statement.id, e.target.value)}
                                          sx={{ mb: 2 }}
                                        />
                                        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
                                          <Button
                                            variant="outlined"
                                            startIcon={<VisibilityIcon />}
                                            onClick={() => handleViewEvidence(statement)}
                                            disabled={statementEvidence.length === 0}
                                          >
                                            View Evidence ({statementEvidence.length})
                                          </Button>
                                          <Button
                                            variant="outlined"
                                            startIcon={<AutoAwesomeIcon />}
                                            onClick={() => generateAISuggestions(statement.id)}
                                            disabled={loadingSuggestions[statement.id]}
                                          >
                                            {loadingSuggestions[statement.id] ? 'Generating...' : 'AI Summary'}
                                          </Button>
                                        </Box>
                                        
                                        <FileUpload
                                          onFilesSelected={(files) => handleFileUpload(statement.id, files)}
                                          accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
                                          multiple
                                        />
                                        
                                        {currentUploadProgress !== undefined && (
                                          <Box sx={{ mt: 2 }}>
                                            <Typography variant="body2" gutterBottom>
                                              Uploading... {currentUploadProgress}%
                                            </Typography>
                                            <LinearProgress variant="determinate" value={currentUploadProgress} />
                                          </Box>
                                        )}
                                      </Box>

                                      {/* Notes Section */}
                                      <Box sx={{ mb: 2 }}>
                                        <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                          <NoteIcon color="primary" />
                                          Notes
                                        </Typography>
                                        <TextField
                                          fullWidth
                                          placeholder="Add a note..."
                                          value={newNoteText}
                                          onChange={(e) => setNewNoteText(e.target.value)}
                                          sx={{ mb: 1 }}
                                        />
                                        <Button
                                          variant="outlined"
                                          startIcon={<AddIcon />}
                                          onClick={() => addNote(statement.id)}
                                          disabled={!newNoteText.trim()}
                                        >
                                          Add Note
                                        </Button>
                                        
                                        {evidenceNotes[statement.id]?.map((note) => (
                                          <Paper key={note.id} sx={{ p: 2, mt: 1, backgroundColor: '#f8f9fa' }}>
                                            <Typography variant="body2">{note.text}</Typography>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 1 }}>
                                              <Typography variant="caption" color="text.secondary">
                                                {new Date(note.timestamp).toLocaleString()}
                                              </Typography>
                                              <Button
                                                size="small"
                                                startIcon={<DeleteIcon />}
                                                onClick={() => deleteNote(statement.id, note.id)}
                                              >
                                                Delete
                                              </Button>
                                            </Box>
                                          </Paper>
                                        ))}
                                      </Box>

                                      {/* AI Suggestions */}
                                      {aiSuggestions[statement.id] && (
                                        <Box sx={{ mt: 3 }}>
                                          <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <LightbulbIcon color="primary" />
                                            AI Suggestions
                                          </Typography>
                                          <List>
                                            {aiSuggestions[statement.id].map((suggestion, index) => (
                                              <ListItem key={index}>
                                                <ListItemText primary={suggestion} />
                                              </ListItem>
                                            ))}
                                          </List>
                                        </Box>
                                      )}
                                    </Box>
                                  </AccordionDetails>
                                </Accordion>
                              </Card>
                            );
                          })}
                        </Box>
                      </Box>
                    )}
                  </Card>
                </Grid>
              );
            })}
          </Grid>



          <Dialog
            open={evidenceDialogOpen}
            onClose={handleCloseEvidenceDialog}
            maxWidth="md"
            fullWidth
          >
            <DialogTitle>
              Evidence for: {selectedStatement?.topic}
            </DialogTitle>
            <DialogContent>
              {selectedStatement && (
                <Box>
                  <Typography variant="body2" sx={{ mb: 2, fontStyle: 'italic' }}>
                    {selectedStatement.statement}
                  </Typography>
                  
                  {loading ? (
                    <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
                      <CircularProgress />
                    </Box>
                  ) : (
                    <List>
                      {getStatementEvidence(selectedStatement.id).map((item) => (
                        <ListItem key={item.id} divider>
                          <ListItemText
                            primary={item.title}
                            secondary={
                              <Box>
                                <Typography variant="body2" color="text.secondary">
                                  {item.description}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  Uploaded: {new Date(item.created_at).toLocaleDateString()}
                                </Typography>
                              </Box>
                            }
                          />
                          <Button
                            size="small"
                            startIcon={<DownloadIcon />}
                            onClick={() => window.open(item.file_url, '_blank')}
                          >
                            View
                          </Button>
                        </ListItem>
                      ))}
                    </List>
                  )}
                </Box>
              )}
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCloseEvidenceDialog}>Close</Button>
            </DialogActions>
          </Dialog>
        </Container>
      </Box>
    </UsageGuard>
  );
}