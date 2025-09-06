import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Rating,
  Tooltip,
  LinearProgress,
  Divider,
  Chip
} from '@mui/material';
import {
  Star as StarIcon,
  StarBorder as StarBorderIcon,
  Info as InfoIcon
} from '@mui/icons-material';

// Custom icons for the rating component
const customIcons = {
  1: {
    icon: <StarIcon style={{ color: '#d32f2f' }} />,
    label: 'Inadequate',
  },
  2: {
    icon: <StarIcon style={{ color: '#ff9800' }} />,
    label: 'Requires Improvement',
  },
  3: {
    icon: <StarIcon style={{ color: '#4caf50' }} />,
    label: 'Good',
  },
  4: {
    icon: <StarIcon style={{ color: '#673ab7' }} />,
    label: 'Outstanding',
  },
};

function IconContainer(props) {
  const { value, ...other } = props;
  // Round the value to nearest integer and ensure it's within valid range
  const roundedValue = Math.max(1, Math.min(4, Math.round(value)));
  const iconData = customIcons[roundedValue];
  
  if (!iconData) {
    return <span {...other}><StarBorderIcon /></span>;
  }
  
  return (
    <Tooltip title={iconData.label}>
      <span {...other}>{iconData.icon}</span>
    </Tooltip>
  );
}

const ScoreCard = ({ category, score, evidenceCount, lastUpdated, description }) => {
  // Calculate progress percentage based on score
  const progressPercentage = (score / 4) * 100;
  
  // Determine color based on score
  const getScoreColor = (score) => {
    if (score >= 3.5) return '#673ab7'; // Outstanding
    if (score >= 2.5) return '#4caf50'; // Good
    if (score >= 1.5) return '#ff9800'; // Requires Improvement
    return '#d32f2f'; // Inadequate
  };
  
  // Get score label
  const getScoreLabel = (score) => {
    if (score >= 3.5) return 'Outstanding';
    if (score >= 2.5) return 'Good';
    if (score >= 1.5) return 'Requires Improvement';
    return 'Inadequate';
  };

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', boxShadow: 2 }}>
      <CardContent sx={{ flexGrow: 1 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          <Typography variant="h6" component="div" gutterBottom>
            {category}
          </Typography>
          <Tooltip title={description} placement="top">
            <InfoIcon color="action" fontSize="small" />
          </Tooltip>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Rating
            name={`${category}-rating`}
            value={score}
            precision={0.5}
            readOnly
            IconContainerComponent={IconContainer}
            emptyIcon={<StarBorderIcon style={{ opacity: 0.55 }} fontSize="inherit" />}
            sx={{ mr: 2 }}
          />
          <Chip 
            label={getScoreLabel(score)} 
            size="small"
            sx={{ 
              bgcolor: getScoreColor(score), 
              color: 'white',
              fontWeight: 'bold'
            }} 
          />
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
          <Box sx={{ width: '100%', mr: 1 }}>
            <LinearProgress 
              variant="determinate" 
              value={progressPercentage} 
              sx={{ 
                height: 8, 
                borderRadius: 5,
                backgroundColor: 'rgba(0,0,0,0.1)',
                '& .MuiLinearProgress-bar': {
                  backgroundColor: getScoreColor(score),
                },
              }} 
            />
          </Box>
          <Box sx={{ minWidth: 35 }}>
            <Typography variant="body2" color="text.secondary">
              {score}/4
            </Typography>
          </Box>
        </Box>
        
        <Divider sx={{ my: 2 }} />
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 2 }}>
          <Typography variant="body2" color="text.secondary">
            Evidence Items: {evidenceCount}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Updated: {lastUpdated}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ScoreCard;