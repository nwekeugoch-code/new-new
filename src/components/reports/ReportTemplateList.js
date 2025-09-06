import React, { useState, useEffect, useCallback } from 'react';
import {
  Box,
  Typography,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  IconButton,
  Divider,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField
} from '@mui/material';
import {
  Delete as DeleteIcon,
  Edit as EditIcon,
  ContentCopy as DuplicateIcon
} from '@mui/icons-material';
import reportService from '../../services/reportService';

const ReportTemplateList = ({ onTemplateUpdated }) => {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [currentTemplate, setCurrentTemplate] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [templateToDelete, setTemplateToDelete] = useState(null);

  const fetchTemplates = useCallback(async () => {
    try {
      setLoading(true);
      const response = await reportService.getReportTemplates();
      setTemplates(response.data || []);
    } catch (err) {
      setError('Failed to fetch templates: ' + err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTemplates();
  }, [fetchTemplates]);

  const handleEditClick = (template) => {
    setCurrentTemplate(template);
    setEditName(template.name);
    setEditDescription(template.description || '');
    setEditDialogOpen(true);
  };

  const handleDeleteClick = (template) => {
    setTemplateToDelete(template);
    setDeleteConfirmOpen(true);
  };

  const handleDuplicateTemplate = async (template) => {
    try {
      setError('');
      setSuccess('');
      
      const duplicateData = {
        ...template,
        name: `${template.name} (Copy)`,
        id: undefined
      };
      
      const response = await reportService.createReportTemplate(duplicateData);
      setTemplates([...templates, response.data]);
      setSuccess(`Template "${template.name}" duplicated successfully`);
      
      if (onTemplateUpdated) {
        onTemplateUpdated();
      }
    } catch (err) {
      setError('Failed to duplicate template: ' + err.message);
    }
  };

  const handleSaveEdit = async () => {
    if (!editName.trim()) {
      setError('Template name is required');
      return;
    }

    try {
      setError('');
      setSuccess('');
      
      const updatedTemplate = {
        ...currentTemplate,
        name: editName.trim(),
        description: editDescription.trim()
      };
      
      const response = await reportService.updateReportTemplate(currentTemplate.id, updatedTemplate);
      
      setTemplates(templates.map(t => 
        t.id === currentTemplate.id ? response.data : t
      ));
      
      setSuccess('Template updated successfully');
      setEditDialogOpen(false);
      
      if (onTemplateUpdated) {
        onTemplateUpdated();
      }
    } catch (err) {
      setError('Failed to update template: ' + err.message);
    }
  };

  const handleConfirmDelete = async () => {
    try {
      setError('');
      setSuccess('');
      
      await reportService.deleteReportTemplate(templateToDelete.id);
      
      setTemplates(templates.filter(t => t.id !== templateToDelete.id));
      setSuccess(`Template "${templateToDelete.name}" deleted successfully`);
      setDeleteConfirmOpen(false);
      
      if (onTemplateUpdated) {
        onTemplateUpdated();
      }
    } catch (err) {
      setError('Failed to delete template: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        Report Templates
      </Typography>
      <Divider sx={{ mb: 3 }} />
      
      {(error || success) && (
        <Box mb={2}>
          {error && <Alert severity="error">{error}</Alert>}
          {success && <Alert severity="success">{success}</Alert>}
        </Box>
      )}

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      ) : templates.length > 0 ? (
        <List>
          {templates.map((template) => (
            <React.Fragment key={template.id}>
              <ListItem alignItems="flex-start">
                <ListItemText
                  primary={template.name}
                  secondary={
                    <>
                      <Typography component="span" variant="body2" color="text.primary">
                        {template.description || 'No description'}
                      </Typography>
                      <Typography variant="caption" display="block" color="text.secondary">
                        Type: {template.type || 'Standard'} | Created: {formatDate(template.createdAt)}
                      </Typography>
                    </>
                  }
                />
                <ListItemSecondaryAction>
                  <IconButton edge="end" aria-label="edit" onClick={() => handleEditClick(template)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton edge="end" aria-label="duplicate" onClick={() => handleDuplicateTemplate(template)}>
                    <DuplicateIcon />
                  </IconButton>
                  <IconButton edge="end" aria-label="delete" onClick={() => handleDeleteClick(template)}>
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
              <Divider variant="inset" component="li" />
            </React.Fragment>
          ))}
        </List>
      ) : (
        <Box sx={{ p: 3, textAlign: 'center' }}>
          <Typography color="text.secondary">
            No templates found. Create your first template using the form.
          </Typography>
        </Box>
      )}

      {/* Edit Dialog */}
      <Dialog open={editDialogOpen} onClose={() => setEditDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Edit Template</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Template Name"
            fullWidth
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            required
          />
          <TextField
            margin="dense"
            label="Description"
            fullWidth
            multiline
            rows={3}
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleSaveEdit} variant="contained" color="primary">
            Save Changes
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onClose={() => setDeleteConfirmOpen(false)}>
        <DialogTitle>Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the template "{templateToDelete?.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} variant="contained" color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Paper>
  );
};

export default ReportTemplateList;