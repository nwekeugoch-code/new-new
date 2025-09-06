import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Button,
  Breadcrumbs,
  Link,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Slider,
  Divider
} from '@mui/material';
import {
  Assessment as AssessmentIcon,
  Edit as EditIcon,
  History as HistoryIcon,
  Refresh as RefreshIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';
import ScoreCard from '../components/ScoreCard';

// Mock data for CQC categories
const cqcCategories = [
  {
    id: 1,
    name: 'Safe',
    score: 3.0,
    evidenceCount: 12,
    lastUpdated: '15 Jun 2023',
    description: 'You are protected from abuse and avoidable harm.'
  },
  {
    id: 2,
    name: 'Effective',
    score: 3.5,
    evidenceCount: 8,
    lastUpdated: '12 Jun 2023',
    description: 'Your care, treatment and support achieves good outcomes, helps you to maintain quality of life and is based on the best available evidence.'
  },
  {
    id: 3,
    name: 'Caring',
    score: 4.0,
    evidenceCount: 7,
    lastUpdated: '10 Jun 2023',
    description: 'Staff involve and treat you with compassion, kindness, dignity and respect.'
  },
  {
    id: 4,
    name: 'Responsive',
    score: 2.5,
    evidenceCount: 6,
    lastUpdated: '8 Jun 2023',
    description: 'Services are organised so that they meet your needs.'
  },
  {
    id: 5,
    name: 'Well-led',
    score: 3.0,
    evidenceCount: 9,
    lastUpdated: '5 Jun 2023',
    description: 'The leadership, management and governance of the organisation assures the delivery of high-quality and person-centred care, supports learning and innovation, and promotes an open and fair culture.'
  }
];

// Complete CQC 34 Quality Statements based on latest assessment guidelines and regulations
const qualityStatements = [
  // Safe (8 quality statements)
  { id: 'S1', category: 'Safe', statement: 'Learning culture: We have a proactive and positive culture of safety based on openness and honesty, in which concerns about safety are investigated and reported thoroughly, and lessons are learned to continually identify and embed good practices.', score: 3.0 },
  { id: 'S2', category: 'Safe', statement: 'Safe systems, pathways and transitions: We work with people and our partners to establish and maintain safe systems of care, in which safety is managed, monitored and assured. We ensure continuity of care, including when people move between different services.', score: 3.2 },
  { id: 'S3', category: 'Safe', statement: 'Safeguarding: We work with people to understand what being safe means to them as well as with our partners on the best way to achieve this. We concentrate on improving people\'s lives while protecting their right to live in safety, free from bullying, harassment, abuse, discrimination, avoidable harm and neglect.', score: 3.5 },
  { id: 'S4', category: 'Safe', statement: 'Involving people to manage risks: We work with people to understand and manage risks by thinking holistically so that care meets their needs in a way that is safe and supportive and enables them to do the things that matter to them.', score: 2.8 },
  { id: 'S5', category: 'Safe', statement: 'Safe environments: We detect and control potential risks in the care environment. We make sure that equipment, facilities and technology support the delivery of safe care.', score: 3.1 },
  { id: 'S6', category: 'Safe', statement: 'Safe and effective staffing: We make sure there are enough qualified, skilled and experienced people, who receive effective support, supervision and development. They work together effectively to provide safe care that meets people\'s individual needs.', score: 2.9 },
  { id: 'S7', category: 'Safe', statement: 'Infection prevention and control: We assess and manage the risk of infection. We detect and control the risk of it spreading and share any concerns with appropriate agencies promptly.', score: 3.3 },
  { id: 'S8', category: 'Safe', statement: 'Medicines optimisation: We make sure that medicines and treatments are safe and meet people\'s needs, capacities and preferences by enabling them to be involved in planning, including when changes happen.', score: 3.0 },

  // Effective (6 quality statements)
  { id: 'E1', category: 'Effective', statement: 'Assessing needs: We maximise the effectiveness of people\'s care and treatment by assessing and reviewing their health, care, wellbeing and communication needs with them.', score: 3.4 },
  { id: 'E2', category: 'Effective', statement: 'Delivering evidence-based care and treatment: We plan and deliver people\'s care and treatment with them, including what is important and matters to them. We do this in line with legislation and current evidence-based good practice and standards.', score: 3.6 },
  { id: 'E3', category: 'Effective', statement: 'How staff and teams work together: We work effectively across teams and services to support people. We make sure they only need to tell their story once by sharing their assessment of needs when they move between different services.', score: 3.2 },
  { id: 'E4', category: 'Effective', statement: 'Supporting people to live healthier lives: We support people to manage their health and wellbeing so they can maximise their independence, choice and control. We support them to live healthier lives and where possible, reduce their future needs for care and support.', score: 3.1 },
  { id: 'E5', category: 'Effective', statement: 'Monitoring and improving outcomes: We routinely monitor people\'s care and treatment to continuously improve it. We ensure that outcomes are positive and consistent, and that they meet both clinical expectations and the expectations of people themselves.', score: 3.3 },
  { id: 'E6', category: 'Effective', statement: 'Consent to care and treatment: We tell people about their rights around consent and respect these when we deliver person-centred care and treatment.', score: 3.7 },

  // Caring (5 quality statements)
  { id: 'C1', category: 'Caring', statement: 'Kindness, compassion and dignity: We always treat people with kindness, empathy and compassion and we respect their privacy and dignity. We treat colleagues from other organisations with kindness and respect.', score: 4.0 },
  { id: 'C2', category: 'Caring', statement: 'Treating people as individuals: We treat people as individuals and make sure their care, support and treatment meets their needs and preferences. We take account of their strengths, abilities, aspirations, culture and unique backgrounds and protected characteristics.', score: 3.8 },
  { id: 'C3', category: 'Caring', statement: 'Independence, choice and control: We promote people\'s independence, so they know their rights and have choice and control over their own care, treatment and wellbeing.', score: 3.9 },
  { id: 'C4', category: 'Caring', statement: 'Responding to people\'s immediate needs: We listen to and understand people\'s concerns and act to address them. We make sure people feel heard and that their concerns are taken seriously.', score: 3.7 },
  { id: 'C5', category: 'Caring', statement: 'Workforce wellbeing and enablement: We create a workplace where staff feel valued, supported and empowered to provide compassionate care. We promote staff wellbeing and create conditions that enable them to care.', score: 3.5 },

  // Responsive (7 quality statements)
  { id: 'R1', category: 'Responsive', statement: 'Person-centred care: We design and deliver care around people\'s needs and preferences. We involve people in decisions about their care and support them to be active partners in their care.', score: 2.8 },
  { id: 'R2', category: 'Responsive', statement: 'Care provision: We provide care and treatment that meets people\'s needs and reflects their preferences. We make reasonable adjustments for people with different needs.', score: 2.6 },
  { id: 'R3', category: 'Responsive', statement: 'Integration and continuity: We work with other services and organisations to provide joined-up care. We make sure people experience smooth transitions between different services and settings.', score: 2.4 },
  { id: 'R4', category: 'Responsive', statement: 'Providing information: We give people the information they need about their care, treatment and support in a way they can understand. We make sure information is accessible and available when people need it.', score: 2.9 },
  { id: 'R5', category: 'Responsive', statement: 'Listening to and involving people: We actively seek and act on feedback from people who use our services, their families and carers. We involve people in improving our services.', score: 2.7 },
  { id: 'R6', category: 'Responsive', statement: 'Equity in access, experiences and outcomes: We make sure that everyone can access our services when they need them. We work to reduce inequalities and improve outcomes for all groups of people.', score: 2.3 },
  { id: 'R7', category: 'Responsive', statement: 'Planning for the future: We plan ahead to meet people\'s changing needs. We work with people to plan for their future care and support needs.', score: 2.5 },

  // Well-led (8 quality statements)
  { id: 'W1', category: 'Well-led', statement: 'Shared direction and culture: We have a clear vision and set of values that put people at the centre of our care. We create a positive culture where everyone is committed to providing high-quality, person-centred care.', score: 3.1 },
  { id: 'W2', category: 'Well-led', statement: 'Capable, compassionate and inclusive leaders: Our leaders have the skills, knowledge and experience to lead effectively. They are visible, approachable and committed to high-quality care and continuous improvement.', score: 3.0 },
  { id: 'W3', category: 'Well-led', statement: 'Freedom to speak up: We create an environment where people feel safe to raise concerns and speak up about issues that affect care quality and safety. We listen to and act on concerns raised.', score: 3.2 },
  { id: 'W4', category: 'Well-led', statement: 'Workforce equality, diversity and inclusion: We promote equality, diversity and inclusion in our workforce. We create an inclusive environment where everyone feels valued and can contribute to providing high-quality care.', score: 2.9 },
  { id: 'W5', category: 'Well-led', statement: 'Governance, management and sustainability: We have effective governance and management systems that support the delivery of high-quality care. We manage resources effectively and plan for the future sustainability of our services.', score: 3.0 },
  { id: 'W6', category: 'Well-led', statement: 'Partnerships and communities: We work in partnership with other organisations and engage with our local communities to improve health and care outcomes. We contribute to system-wide improvements in care quality.', score: 2.8 },
  { id: 'W7', category: 'Well-led', statement: 'Learning, improvement and innovation: We have a culture of continuous learning and improvement. We use data and feedback to drive improvements and we encourage innovation to enhance care quality.', score: 3.1 },
  { id: 'W8', category: 'Well-led', statement: 'Environmental sustainability: We consider the environmental impact of our services and take action to reduce our carbon footprint. We promote sustainable practices in our day-to-day operations.', score: 2.7 }
];

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`scoring-tabpanel-${index}`}
      aria-labelledby={`scoring-tab-${index}`}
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

const ScoringPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [openScoreDialog, setOpenScoreDialog] = useState(false);
  const [selectedStatement, setSelectedStatement] = useState(null);
  const [scoreValue, setScoreValue] = useState(3);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleOpenScoreDialog = (statement) => {
    setSelectedStatement(statement);
    setScoreValue(statement.score);
    setOpenScoreDialog(true);
  };
  
  const handleCloseScoreDialog = () => {
    setOpenScoreDialog(false);
    setSelectedStatement(null);
  };
  
  const handleScoreChange = (event, newValue) => {
    setScoreValue(newValue);
  };
  
  const handleSaveScore = () => {
    // In a real application, this would update the score in the database
    console.log(`Updated score for ${selectedStatement.id} to ${scoreValue}`);
    handleCloseScoreDialog();
  };

  // Get score label and color
  const getScoreInfo = (score) => {
    if (score >= 3.5) return { label: 'Outstanding', color: '#673ab7' };
    if (score >= 2.5) return { label: 'Good', color: '#4caf50' };
    if (score >= 1.5) return { label: 'Requires Improvement', color: '#ff9800' };
    return { label: 'Inadequate', color: '#d32f2f' };
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link color="inherit" component={RouterLink} to="/dashboard" underline="hover">
            Dashboard
          </Link>
          <Typography color="text.primary">Scoring System</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          CQC Scoring System
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track and manage your CQC assessment scores across all categories and quality statements.
        </Typography>
      </Box>

      <Paper sx={{ width: '100%', mb: 4 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          variant="fullWidth"
        >
          <Tab icon={<AssessmentIcon />} label="Overall Scores" />
          <Tab icon={<EditIcon />} label="Quality Statements" />
          <Tab icon={<HistoryIcon />} label="Score History" />
        </Tabs>

        {/* Overall Scores Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">CQC Assessment Categories</Typography>
            <Button 
              variant="outlined" 
              startIcon={<RefreshIcon />}
              size="small"
            >
              Recalculate Scores
            </Button>
          </Box>
          
          <Grid container spacing={3}>
            {cqcCategories.map((category) => (
              <Grid item xs={12} sm={6} md={4} key={category.id}>
                <ScoreCard 
                  category={category.name}
                  score={category.score}
                  evidenceCount={category.evidenceCount}
                  lastUpdated={category.lastUpdated}
                  description={category.description}
                />
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ mt: 4, p: 2, bgcolor: '#f5f5f5', borderRadius: 1 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight="bold">
              About CQC Scoring
            </Typography>
            <Typography variant="body2" paragraph>
              The Care Quality Commission (CQC) uses a four-point scale to rate services:
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 1, bgcolor: '#673ab7', color: 'white', textAlign: 'center' }}>
                  <Typography variant="subtitle2">Outstanding</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 1, bgcolor: '#4caf50', color: 'white', textAlign: 'center' }}>
                  <Typography variant="subtitle2">Good</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 1, bgcolor: '#ff9800', color: 'white', textAlign: 'center' }}>
                  <Typography variant="subtitle2">Requires Improvement</Typography>
                </Paper>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Paper sx={{ p: 1, bgcolor: '#d32f2f', color: 'white', textAlign: 'center' }}>
                  <Typography variant="subtitle2">Inadequate</Typography>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </TabPanel>

        {/* Quality Statements Tab */}
        <TabPanel value={tabValue} index={1}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>Quality Statements Scoring</Typography>
            <Typography variant="body2" color="text.secondary">
              Review and update scores for individual quality statements within each CQC category.
            </Typography>
          </Box>
          
          {['Safe', 'Effective', 'Caring', 'Responsive', 'Well-led'].map((category) => {
            const categoryStatements = qualityStatements.filter(s => s.category === category);
            
            return (
              <Box key={category} sx={{ mb: 4 }}>
                <Typography variant="subtitle1" gutterBottom sx={{ fontWeight: 'bold', color: 'primary.main' }}>
                  {category}
                </Typography>
                <Divider sx={{ mb: 2 }} />
                
                <Grid container spacing={2}>
                  {categoryStatements.map((statement) => {
                    const scoreInfo = getScoreInfo(statement.score);
                    
                    return (
                      <Grid item xs={12} key={statement.id}>
                        <Paper sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <Box>
                            <Typography variant="subtitle2" sx={{ fontWeight: 'bold' }}>
                              {statement.id}: {statement.statement}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Typography 
                              variant="body2" 
                              sx={{ 
                                mr: 2, 
                                fontWeight: 'bold',
                                color: scoreInfo.color
                              }}
                            >
                              {scoreInfo.label} ({statement.score})
                            </Typography>
                            <Button 
                              size="small" 
                              variant="outlined"
                              onClick={() => handleOpenScoreDialog(statement)}
                            >
                              Update
                            </Button>
                          </Box>
                        </Paper>
                      </Grid>
                    );
                  })}
                </Grid>
              </Box>
            );
          })}
        </TabPanel>

        {/* Score History Tab */}
        <TabPanel value={tabValue} index={2}>
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" gutterBottom>Score History</Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Track changes in your CQC scores over time.
            </Typography>
            <Typography variant="body2" color="text.secondary">
              This feature is coming soon. It will allow you to view historical score data and track improvements.
            </Typography>
          </Box>
        </TabPanel>
      </Paper>
      
      {/* Score Update Dialog */}
      <Dialog open={openScoreDialog} onClose={handleCloseScoreDialog}>
        <DialogTitle>
          Update Score for {selectedStatement?.id}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ p: 1 }}>
            <Typography variant="subtitle1" gutterBottom>
              {selectedStatement?.statement}
            </Typography>
            
            <Box sx={{ mt: 3, mb: 2 }}>
              <Typography id="score-slider" gutterBottom>
                Score: {scoreValue} - {getScoreInfo(scoreValue).label}
              </Typography>
              <Slider
                aria-labelledby="score-slider"
                value={scoreValue}
                onChange={handleScoreChange}
                step={0.5}
                marks
                min={1}
                max={4}
                valueLabelDisplay="auto"
                sx={{
                  color: getScoreInfo(scoreValue).color,
                  '& .MuiSlider-thumb': {
                    backgroundColor: getScoreInfo(scoreValue).color,
                  },
                  '& .MuiSlider-track': {
                    backgroundColor: getScoreInfo(scoreValue).color,
                  },
                }}
              />
            </Box>
            
            <TextField
              label="Justification"
              multiline
              rows={4}
              fullWidth
              placeholder="Provide justification for this score..."
              variant="outlined"
              margin="normal"
            />
            
            <FormControl fullWidth margin="normal">
              <InputLabel>Evidence References</InputLabel>
              <Select
                multiple
                value={[]}
                label="Evidence References"
                renderValue={(selected) => selected.join(', ')}
              >
                <MenuItem value="EV-001">EV-001: Staff Training Records</MenuItem>
                <MenuItem value="EV-002">EV-002: Patient Feedback Survey</MenuItem>
                <MenuItem value="EV-003">EV-003: Clinical Audit Report</MenuItem>
                <MenuItem value="EV-004">EV-004: Staff Rota Analysis</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseScoreDialog}>Cancel</Button>
          <Button onClick={handleSaveScore} variant="contained">
            Save Score
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ScoringPage;