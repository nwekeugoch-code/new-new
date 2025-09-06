import React from 'react';
import {
  Alert,
  Box,
  Button,
  Typography,
  Card,
  CardContent,
  CardActions,
  Grid,
  Chip
} from '@mui/material';
import {
  Assessment as AssessmentIcon,
  PlayArrow as PlayArrowIcon,
  Timer as TimerIcon,
  Star as StarIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const WelcomeBanner = ({ trialDaysRemaining = 3, onDismiss }) => {
  return (
    <Card 
      elevation={3} 
      sx={{ 
        mb: 4, 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Background decoration */}
      <Box
        sx={{
          position: 'absolute',
          top: -50,
          right: -50,
          width: 200,
          height: 200,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.1)',
          zIndex: 0
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          bottom: -30,
          left: -30,
          width: 150,
          height: 150,
          borderRadius: '50%',
          background: 'rgba(255, 255, 255, 0.05)',
          zIndex: 0
        }}
      />
      
      <CardContent sx={{ position: 'relative', zIndex: 1, pb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <StarIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h5" component="h2" fontWeight="bold">
            Welcome to Qualistat Auditor!
          </Typography>
        </Box>
        
        <Grid container spacing={3} alignItems="center">
          <Grid item xs={12} md={8}>
            <Typography variant="h6" sx={{ mb: 1, opacity: 0.95 }}>
              Your 4-day free trial has started! 🎉
            </Typography>
            <Typography variant="body1" sx={{ mb: 2, opacity: 0.9 }}>
              Get full access to all CQC assessment features. Start your first assessment now and experience how easy compliance can be.
            </Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
              <Chip 
                icon={<TimerIcon />}
                label={`${trialDaysRemaining} days remaining`}
                sx={{ 
                  bgcolor: 'rgba(255, 255, 255, 0.2)', 
                  color: 'white',
                  fontWeight: 'bold'
                }}
              />
              <Typography variant="body2" sx={{ opacity: 0.8 }}>
                • Full assessment access • Unlimited evidence upload • Complete CQC framework
              </Typography>
            </Box>
          </Grid>
          
          <Grid item xs={12} md={4} sx={{ textAlign: { xs: 'left', md: 'right' } }}>
            <Box sx={{ display: 'flex', flexDirection: { xs: 'row', md: 'column' }, gap: 1 }}>
              <Button
                component={RouterLink}
                to="/assessment"
                variant="contained"
                size="large"
                startIcon={<PlayArrowIcon />}
                sx={{
                  bgcolor: 'white',
                  color: 'primary.main',
                  fontWeight: 'bold',
                  '&:hover': {
                    bgcolor: 'rgba(255, 255, 255, 0.9)',
                    transform: 'translateY(-2px)'
                  },
                  transition: 'all 0.3s ease'
                }}
              >
                Start First Assessment
              </Button>
              
              <Button
                component={RouterLink}
                to="/help"
                variant="outlined"
                size="medium"
                sx={{
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Quick Start Guide
              </Button>
            </Box>
          </Grid>
        </Grid>
      </CardContent>
      
      {onDismiss && (
        <CardActions sx={{ position: 'relative', zIndex: 1, pt: 0 }}>
          <Button 
            size="small" 
            onClick={onDismiss}
            sx={{ color: 'rgba(255, 255, 255, 0.7)' }}
          >
            Dismiss
          </Button>
        </CardActions>
      )}
    </Card>
  );
};

export default WelcomeBanner;