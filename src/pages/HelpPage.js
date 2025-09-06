import React, { useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Paper,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Breadcrumbs,
  Link,
  TextField,
  InputAdornment,
  Button,
  Card,
  CardContent,
  CardMedia,
  Divider
} from '@mui/material';
import {
  ExpandMore as ExpandMoreIcon,
  Search as SearchIcon,
  HelpOutline as HelpOutlineIcon,
  MenuBook as MenuBookIcon,
  VideoLibrary as VideoLibraryIcon,
  QuestionAnswer as QuestionAnswerIcon,
  School as SchoolIcon,
  Description as DescriptionIcon,
  CheckCircleOutline as CheckCircleOutlineIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`help-tabpanel-${index}`}
      aria-labelledby={`help-tab-${index}`}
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

// Mock data for FAQ items
const faqItems = [
  {
    question: 'What is the CQC framework?',
    answer: 'The Care Quality Commission (CQC) framework is the independent regulator of health and social care in England. The framework assesses services based on five key questions: Is the service safe? Is it effective? Is it caring? Is it responsive to people\'s needs? Is it well-led?'
  },
  {
    question: 'How does the scoring system work?',
    answer: 'The Qualistat Auditor scoring system aligns with CQC ratings: Outstanding, Good, Requires Improvement, and Inadequate. Each quality statement is scored individually, with evidence linked to support the rating. The system calculates overall domain scores based on individual statement scores.'
  },
  {
    question: 'How do I add evidence to the system?',
    answer: 'Navigate to the Evidence page, click on "Add Evidence", fill in the required details including title, description, and relevant CQC domains/statements. You can attach files, add tags, and link to other evidence items. Once submitted, the evidence will be available in your evidence collection.'
  },
  {
    question: 'Can I collaborate with my team on assessments?',
    answer: 'Yes, the Collaboration feature allows you to add team members, assign specific CQC domains to individuals, track activity, and communicate through the team chat. You can see who has contributed evidence and made scoring decisions.'
  },
  {
    question: 'How do I generate reports for CQC inspections?',
    answer: 'From the Dashboard, click on "Generate Report". You can select which domains to include, choose a date range for evidence, and select the report format. The system will compile all relevant evidence, scores, and improvement actions into a comprehensive report ready for inspection.'
  },
  {
    question: 'Is my data secure in the system?',
    answer: 'Yes, Qualistat Auditor employs industry-standard encryption for all data, both in transit and at rest. User permissions ensure that only authorized personnel can access sensitive information. Regular backups protect against data loss.'
  },
];

// Mock data for video tutorials
const videoTutorials = [
  {
    id: 1,
    title: 'Getting Started with Qualistat Auditor',
    duration: '5:32',
    thumbnail: 'https://via.placeholder.com/300x180',
    description: 'Learn the basics of navigating the Qualistat Auditor platform and setting up your organization profile.'
  },
  {
    id: 2,
    title: 'Evidence Collection Best Practices',
    duration: '7:15',
    thumbnail: 'https://via.placeholder.com/300x180',
    description: 'Discover effective strategies for gathering, organizing, and linking evidence to CQC quality statements.'
  },
  {
    id: 3,
    title: 'Scoring and Assessment Guide',
    duration: '6:48',
    thumbnail: 'https://via.placeholder.com/300x180',
    description: 'Learn how to apply consistent scoring across all CQC domains and justify your ratings with evidence.'
  },
  {
    id: 4,
    title: 'Team Collaboration Features',
    duration: '4:22',
    thumbnail: 'https://via.placeholder.com/300x180',
    description: 'See how to effectively collaborate with your team on CQC assessments using the platform\'s features.'
  },
];

// Mock data for quick guides
const quickGuides = [
  {
    title: 'Setting Up Your Account',
    steps: [
      'Register with your organization email',
      'Complete your profile information',
      'Set notification preferences',
      'Connect with your team members'
    ]
  },
  {
    title: 'Adding Your First Evidence',
    steps: [
      'Navigate to the Evidence page',
      'Click "Add Evidence" button',
      'Fill in the evidence details form',
      'Link to relevant CQC statements',
      'Upload any supporting files'
    ]
  },
  {
    title: 'Completing a Domain Assessment',
    steps: [
      'Go to the Scoring page',
      'Select the domain to assess',
      'Review linked evidence',
      'Assign ratings to each statement',
      'Provide justification for ratings',
      'Save and publish your assessment'
    ]
  },
];

const HelpPage = () => {
  const [tabValue, setTabValue] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(false);
  
  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };
  
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  const handleAccordionChange = (panel) => (event, isExpanded) => {
    setExpandedFaq(isExpanded ? panel : false);
  };
  
  // Filter FAQ items based on search term
  const filteredFaqItems = faqItems.filter(item => 
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.answer.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Breadcrumbs aria-label="breadcrumb">
          <Link color="inherit" component={RouterLink} to="/dashboard" underline="hover">
            Dashboard
          </Link>
          <Typography color="text.primary">Help & Resources</Typography>
        </Breadcrumbs>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Help & Resources
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Find answers, tutorials, and guides to help you make the most of Qualistat Auditor.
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
          <Tab icon={<QuestionAnswerIcon />} label="FAQ" />
          <Tab icon={<VideoLibraryIcon />} label="Video Tutorials" />
          <Tab icon={<MenuBookIcon />} label="User Guide" />
          <Tab icon={<SchoolIcon />} label="CQC Resources" />
        </Tabs>

        {/* FAQ Tab */}
        <TabPanel value={tabValue} index={0}>
          <Box sx={{ mb: 3 }}>
            <TextField
              fullWidth
              placeholder="Search frequently asked questions..."
              value={searchTerm}
              onChange={handleSearchChange}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              variant="outlined"
            />
          </Box>
          
          {filteredFaqItems.length > 0 ? (
            filteredFaqItems.map((item, index) => (
              <Accordion 
                key={index}
                expanded={expandedFaq === `panel${index}`}
                onChange={handleAccordionChange(`panel${index}`)}
                sx={{ mb: 1 }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography sx={{ fontWeight: 'medium' }}>
                    <HelpOutlineIcon sx={{ mr: 1, verticalAlign: 'middle', fontSize: '1.2rem' }} />
                    {item.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1">
                    {item.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="body1" color="text.secondary">
                No FAQ items found matching your search.
              </Typography>
            </Box>
          )}
          
          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              Can't find what you're looking for?
            </Typography>
            <Button variant="contained" startIcon={<QuestionAnswerIcon />}>
              Contact Support
            </Button>
          </Box>
        </TabPanel>

        {/* Video Tutorials Tab */}
        <TabPanel value={tabValue} index={1}>
          <Grid container spacing={3}>
            {videoTutorials.map((video) => (
              <Grid item xs={12} sm={6} key={video.id}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <CardMedia
                    component="img"
                    height="180"
                    image={video.thumbnail}
                    alt={video.title}
                  />
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                      <Typography variant="h6" component="h3">
                        {video.title}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {video.duration}
                      </Typography>
                    </Box>
                    <Typography variant="body2" color="text.secondary">
                      {video.description}
                    </Typography>
                  </CardContent>
                  <Box sx={{ p: 2, pt: 0 }}>
                    <Button variant="outlined" fullWidth startIcon={<VideoLibraryIcon />}>
                      Watch Tutorial
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ mt: 4, textAlign: 'center' }}>
            <Button variant="contained">
              View All Tutorials
            </Button>
          </Box>
        </TabPanel>

        {/* User Guide Tab */}
        <TabPanel value={tabValue} index={2}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={8}>
              <Typography variant="h5" gutterBottom>
                Quick Start Guides
              </Typography>
              
              {quickGuides.map((guide, index) => (
                <Paper 
                  key={index} 
                  elevation={1} 
                  sx={{ p: 3, mb: 3, borderRadius: 2 }}
                >
                  <Typography variant="h6" gutterBottom>
                    {guide.title}
                  </Typography>
                  <List>
                    {guide.steps.map((step, stepIndex) => (
                      <ListItem key={stepIndex} sx={{ py: 0.5 }}>
                        <ListItemIcon sx={{ minWidth: 36 }}>
                          <CheckCircleOutlineIcon color="primary" />
                        </ListItemIcon>
                        <ListItemText primary={step} />
                      </ListItem>
                    ))}
                  </List>
                </Paper>
              ))}
              
              <Box sx={{ mt: 4, mb: 2 }}>
                <Typography variant="h5" gutterBottom>
                  Comprehensive Documentation
                </Typography>
                <Typography variant="body1" paragraph>
                  Our detailed user manual covers all aspects of the Qualistat Auditor platform, from basic navigation to advanced features.
                </Typography>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    startIcon={<DescriptionIcon />}
                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                  >
                    User Manual (PDF)
                  </Button>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Button 
                    variant="outlined" 
                    fullWidth 
                    startIcon={<MenuBookIcon />}
                    sx={{ justifyContent: 'flex-start', py: 1.5 }}
                  >
                    Online Documentation
                  </Button>
                </Grid>
              </Grid>
            </Grid>
            
            <Grid item xs={12} md={4}>
              <Paper sx={{ p: 3, mb: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Getting Support
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <List disablePadding>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemIcon>
                      <QuestionAnswerIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Live Chat Support" 
                      secondary="Available 9am-5pm, Monday-Friday" 
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemIcon>
                      <HelpOutlineIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Email Support" 
                      secondary="info@qualistat.org" 
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemIcon>
                      <SchoolIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Training Sessions" 
                      secondary="Book a personalized training" 
                    />
                  </ListItem>
                </List>
                <Box sx={{ mt: 2 }}>
                  <Button variant="contained" fullWidth>
                    Contact Support
                  </Button>
                </Box>
              </Paper>
              
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Latest Updates
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <List disablePadding>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText 
                      primary="New Team Collaboration Features" 
                      secondary="Released: 2 weeks ago" 
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText 
                      primary="Enhanced Evidence Management" 
                      secondary="Released: 1 month ago" 
                    />
                  </ListItem>
                  <ListItem sx={{ px: 0, py: 1 }}>
                    <ListItemText 
                      primary="Updated CQC Framework Integration" 
                      secondary="Released: 2 months ago" 
                    />
                  </ListItem>
                </List>
                <Box sx={{ mt: 2 }}>
                  <Button variant="outlined" fullWidth>
                    View All Updates
                  </Button>
                </Box>
              </Paper>
            </Grid>
          </Grid>
        </TabPanel>

        {/* CQC Resources Tab */}
        <TabPanel value={tabValue} index={3}>
          <Box sx={{ mb: 4 }}>
            <Typography variant="h5" gutterBottom>
              CQC Framework Resources
            </Typography>
            <Typography variant="body1" paragraph>
              Access official Care Quality Commission (CQC) resources to better understand the assessment framework and requirements.
            </Typography>
          </Box>
          
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, height: '100%', borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Key CQC Documents
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <DescriptionIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="CQC Assessment Framework" 
                      secondary="Official framework documentation" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <DescriptionIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Key Lines of Enquiry (KLOEs)" 
                      secondary="Detailed assessment criteria" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <DescriptionIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Quality Statements Guide" 
                      secondary="Understanding quality statements" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <DescriptionIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="Evidence Collection Guidelines" 
                      secondary="Best practices for evidence" 
                    />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Paper sx={{ p: 3, height: '100%', borderRadius: 2 }}>
                <Typography variant="h6" gutterBottom>
                  CQC Online Resources
                </Typography>
                <List>
                  <ListItem>
                    <ListItemIcon>
                      <MenuBookIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="CQC Official Website" 
                      secondary="www.cqc.org.uk" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <VideoLibraryIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="CQC Webinars" 
                      secondary="Recorded guidance sessions" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <SchoolIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="CQC Training Resources" 
                      secondary="Official training materials" 
                    />
                  </ListItem>
                  <ListItem>
                    <ListItemIcon>
                      <QuestionAnswerIcon />
                    </ListItemIcon>
                    <ListItemText 
                      primary="CQC Support Contacts" 
                      secondary="Get help directly from CQC" 
                    />
                  </ListItem>
                </List>
              </Paper>
            </Grid>
          </Grid>
          
          <Box sx={{ mt: 4, p: 3, bgcolor: '#f5f5f5', borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>
              How Qualistat Auditor Aligns with CQC Requirements
            </Typography>
            <Typography variant="body1" paragraph>
              Our platform is designed to directly support your CQC compliance efforts by mapping all features to the official CQC framework. The evidence gathering, scoring system, and reporting tools are all structured around the five key questions and quality statements defined by CQC.
            </Typography>
            <Button variant="contained">
              Learn More About Our CQC Alignment
            </Button>
          </Box>
        </TabPanel>
      </Paper>
    </Container>
  );
};

export default HelpPage;