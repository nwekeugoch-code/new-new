import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  Typography,
  Stack,
} from '@mui/material';
import SecurityIcon from '@mui/icons-material/Security';
import HealthAndSafetyIcon from '@mui/icons-material/HealthAndSafety';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccessibilityNewIcon from '@mui/icons-material/AccessibilityNew';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import AssessmentIcon from '@mui/icons-material/Assessment';
import GroupsIcon from '@mui/icons-material/Groups';
import InsightsIcon from '@mui/icons-material/Insights';

function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <Box className="hero-section">
        <Container maxWidth="md">
          <Typography
            variant="h2"
            component="h1"
            gutterBottom
            align="center"
            sx={{ fontWeight: 700, color: '#1e293b' }}
          >
            Welcome to Qualistat Auditor
          </Typography>
          <Typography
            variant="h5"
            align="center"
            color="#64748b"
            paragraph
            sx={{ mb: 4 }}
          >
            Your collaborative platform for mastering the new CQC assessment framework.
            Navigate the complexities of CQC compliance with confidence.
          </Typography>
          <Typography
            variant="h6"
            align="center"
            color="#64748b"
            paragraph
          >
            Our tool is expertly designed for care services, managers, and independent
            assessors, providing a unified space to prepare, collaborate, and excel
            under the CQC's new assessment model.
          </Typography>
          <Typography
            variant="h5"
            align="center"
            color="#1e293b"
            sx={{ fontWeight: 500, mt: 2, mb: 4 }}
          >
            Stay Ahead, Together.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
          >
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Sign Up
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Request a Demo
            </Button>
          </Stack>
        </Container>
      </Box>

      {/* Why Choose Us Section */}
      <Container maxWidth="lg" sx={{ mt: 8, mb: 8 }} id="features">
        <Typography
          variant="h3"
          component="h2"
          gutterBottom
          align="center"
          sx={{ mb: 6, color: '#1e293b' }}
        >
          Why Choose Qualistat Auditor?
        </Typography>
        <Typography variant="body1" paragraph align="center" sx={{ mb: 6, color: '#64748b' }}>
          The CQC's approach to regulation has evolved. Assessments are now more flexible,
          transparent, and continuous, moving beyond periodic inspections to regular
          judgements based on robust evidence. Our platform is built from the ground up
          to align with this new methodology, ensuring you are always prepared and compliant.
        </Typography>

        <Typography
          variant="h4"
          component="h3"
          gutterBottom
          align="center"
          sx={{ mb: 6, color: '#1e293b' }}
        >
          Key Features Aligned with the CQC Framework
        </Typography>

        <Grid container spacing={4}>
          {/* Feature 1 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <AssessmentIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Master the Quality Statements
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Move seamlessly from the old Key Lines of Enquiry (KLOEs) to the new
                  Quality Statements. Our tool structures your self-assessment around
                  these core commitments, which form the foundation of the CQC's framework
                  under the five key questions: Safe, Effective, Caring, Responsive, and Well-led.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Feature 2 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <InsightsIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Streamline Your Evidence Gathering
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  The CQC now uses six specific evidence categories to make its judgements.
                  Our platform helps you collate, manage, and assign your evidence—from
                  'People's experience' to 'Processes'—directly against the relevant
                  quality statements, creating a clear and structured audit trail.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Feature 3 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <HealthAndSafetyIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Understand the New Scoring System
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Demystify the CQC's new scoring methodology. Track your performance as
                  you would be assessed, using the 1 to 4 scoring scale for each quality
                  statement. Our dashboard calculates your percentage scores for each key
                  question, helping you understand your position within the CQC's rating
                  thresholds (Inadequate, Requires Improvement, Good, Outstanding).
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Feature 4 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <GroupsIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Enable Seamless Collaboration
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  Compliance is a team effort. Our tool provides a collaborative environment
                  where your managers, staff, and external assessors can work together.
                  Assign tasks, share documents, and track progress against priority
                  quality statements to ensure everyone is aligned and contributing to
                  your compliance goals.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Feature 5 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <SecurityIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Prepare for a Continuous Assessment Model
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  The CQC now makes judgements about quality more regularly, based on
                  evidence gathered at different times. Our platform supports this shift
                  by enabling ongoing monitoring and continuous improvement. Be ready for
                  both planned and responsive assessments by maintaining an up-to-date and
                  transparent view of your service's quality.
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          {/* Feature 6 */}
          <Grid item xs={12} md={6}>
            <Card className="feature-card" elevation={2}>
              <CardContent sx={{ p: 4 }}>
                <Box display="flex" alignItems="center" mb={2}>
                  <AccountBalanceIcon
                    className="feature-icon"
                    sx={{ fontSize: 40, mr: 2, color: 'primary.main' }}
                  />
                  <Typography variant="h5" component="h3">
                    Drive Good Governance and a Positive Culture
                  </Typography>
                </Box>
                <Typography variant="body1" color="text.secondary">
                  With a strengthened focus on the 'Well-led' key question, our tool helps
                  you demonstrate effective governance, a positive and inclusive culture,
                  and a commitment to continuous learning. Align your vision and strategy
                  with the CQC's expectations for compassionate and capable leadership.
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box className="cta-section">
        <Container maxWidth="md" sx={{ py: 8 }}>
          <Typography variant="h3" component="h2" align="center" gutterBottom sx={{ color: '#1e293b' }}>
            Get Started Today
          </Typography>
          <Typography variant="h6" align="center" color="#64748b" paragraph>
            Transform your approach to CQC assessments. Empower your team, streamline your
            processes, and demonstrate the high-quality, person-centred care you deliver every day.
          </Typography>
          <Stack
            direction={{ xs: 'column', sm: 'row' }}
            spacing={2}
            justifyContent="center"
            sx={{ mt: 4 }}
          >
            <Button
              component={RouterLink}
              to="/register"
              variant="contained"
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Sign Up
            </Button>
            <Button
              variant="outlined"
              color="primary"
              size="large"
              sx={{ px: 4, py: 1.5 }}
            >
              Request a Demo
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}

export default HomePage;