import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box, 
  Chip, 
  IconButton,
  Menu,
  MenuItem,
  CardActions,
  Button
} from '@mui/material';
import { 
  MoreVert as MoreVertIcon,
  AttachFile as AttachFileIcon,
  Comment as CommentIcon,
  Link as LinkIcon
} from '@mui/icons-material';

const EvidenceItem = ({ evidence }) => {
  const [anchorEl, setAnchorEl] = React.useState(null);
  
  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <Card sx={{ mb: 2, boxShadow: 2 }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Typography variant="h6" component="div">
            {evidence.title}
          </Typography>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>Edit</MenuItem>
            <MenuItem onClick={handleMenuClose}>Delete</MenuItem>
            <MenuItem onClick={handleMenuClose}>Share</MenuItem>
          </Menu>
        </Box>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {evidence.description}
        </Typography>
        
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          {evidence.tags.map((tag, index) => (
            <Chip 
              key={index} 
              label={tag} 
              size="small" 
              color={tag.toLowerCase().includes('good') ? 'success' : 
                    tag.toLowerCase().includes('requires') ? 'warning' : 'default'}
            />
          ))}
        </Box>
        
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              Related to: {evidence.relatedTo}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            Added: {evidence.dateAdded}
          </Typography>
        </Box>
      </CardContent>
      
      <CardActions sx={{ justifyContent: 'space-between', px: 2, pb: 1 }}>
        <Box>
          <IconButton size="small" title="Attachments">
            <AttachFileIcon fontSize="small" />
            <Typography variant="caption" sx={{ ml: 0.5 }}>
              {evidence.attachments}
            </Typography>
          </IconButton>
          <IconButton size="small" title="Comments" sx={{ ml: 1 }}>
            <CommentIcon fontSize="small" />
            <Typography variant="caption" sx={{ ml: 0.5 }}>
              {evidence.comments}
            </Typography>
          </IconButton>
          <IconButton size="small" title="Links" sx={{ ml: 1 }}>
            <LinkIcon fontSize="small" />
            <Typography variant="caption" sx={{ ml: 0.5 }}>
              {evidence.links}
            </Typography>
          </IconButton>
        </Box>
        <Button size="small" variant="outlined">View Details</Button>
      </CardActions>
    </Card>
  );
};

export default EvidenceItem;