import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Avatar,
  Box,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Email as EmailIcon,
  Chat as ChatIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';
import { Link as RouterLink } from 'react-router-dom';

const TeamMember = ({ member }) => {
  // Function to get initials from name
  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  // Function to get avatar color based on role
  const getAvatarColor = (role) => {
    switch (role.toLowerCase()) {
      case 'admin':
        return '#3f51b5'; // Indigo
      case 'manager':
        return '#009688'; // Teal
      case 'assessor':
        return '#ff9800'; // Orange
      case 'contributor':
        return '#4caf50'; // Green
      default:
        return '#9e9e9e'; // Grey
    }
  };

  return (
    <Card 
      sx={{ 
        display: 'flex', 
        mb: 2, 
        background: 'rgba(255, 255, 255, 0.08)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.12)',
        borderRadius: 2,
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        '&:hover': {
          transform: 'translateY(-4px)',
          background: 'rgba(255, 255, 255, 0.12)',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
        },
      }}
    >
      <Box sx={{ 
        display: 'flex', 
        flexDirection: 'column', 
        p: 2, 
        alignItems: 'center', 
        background: 'rgba(255, 255, 255, 0.05)', 
        width: 100,
        borderRadius: '8px 0 0 8px',
      }}>
        <Avatar
          sx={{
            width: 64,
            height: 64,
            mb: 1,
            bgcolor: getAvatarColor(member.role),
            fontSize: '1.5rem'
          }}
        >
          {member.avatar ? (
            <img src={member.avatar} alt={member.name} style={{ width: '100%', height: '100%' }} />
          ) : (
            getInitials(member.name)
          )}
        </Avatar>
        <Chip
          label={member.role}
          size="small"
          sx={{
            bgcolor: getAvatarColor(member.role),
            color: 'white',
            fontWeight: 'bold',
            fontSize: '0.7rem'
          }}
        />
      </Box>
      
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box>
          <Typography 
            variant="h6" 
            component="div"
            sx={{ 
              color: 'white',
              fontWeight: 600,
              mb: 0.5,
            }}
          >
            {member.name}
          </Typography>
          <Typography 
            variant="body2" 
            gutterBottom
            sx={{ 
              color: 'rgba(255, 255, 255, 0.7)',
              fontWeight: 500,
            }}
          >
            {member.title}
          </Typography>
          <Typography 
            variant="body2"
            sx={{ 
              color: 'rgba(255, 255, 255, 0.6)',
              lineHeight: 1.5,
            }}
          >
            {member.description}
          </Typography>
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
          <Box>
            <Typography 
              variant="caption" 
              sx={{ 
                color: 'rgba(255, 255, 255, 0.5)',
                fontSize: '0.75rem',
              }}
            >
              Assigned Areas: {member.assignedAreas.join(', ')}
            </Typography>
          </Box>
          
          <Box>
            <Tooltip title="Send Email">
              <IconButton 
                size="small"
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <EmailIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="Chat">
              <IconButton 
                size="small"
                sx={{
                  color: 'rgba(255, 255, 255, 0.7)',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <ChatIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Tooltip title="View Assignments in Assessment">
              <IconButton 
                size="small"
                component={RouterLink}
                to="/assessment"
                sx={{
                  color: '#667eea',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    color: 'white',
                    backgroundColor: 'rgba(102, 126, 234, 0.2)',
                    transform: 'scale(1.1)',
                  }
                }}
              >
                <AssignmentIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TeamMember;