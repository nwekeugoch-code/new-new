import React, { useState, useCallback } from 'react';
import {
  Box,
  Button,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Alert,
  CircularProgress,
  Paper,
  Chip
} from '@mui/material';
import {
  CloudUpload as CloudUploadIcon,
  AttachFile as AttachFileIcon,
  Delete as DeleteIcon,
  InsertDriveFile as FileIcon
} from '@mui/icons-material';
import { evidenceService } from '../services';

const FileUpload = ({ 
  onUploadComplete, 
  onUploadError, 
  acceptedFileTypes = '*/*',
  maxFiles = 10,
  maxFileSize = 10 * 1024 * 1024, // 10MB
  showPreview = true,
  metadata = {}
}) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [uploadState, setUploadState] = useState({ 
    loading: false, 
    error: null, 
    success: null 
  });
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleFileSelect = useCallback((event) => {
    const files = Array.from(event.target.files);
    
    // Validate file count
    if (files.length > maxFiles) {
      setUploadState({
        loading: false,
        error: `Maximum ${maxFiles} files allowed`,
        success: null
      });
      return;
    }

    // Validate file sizes
    const oversizedFiles = files.filter(file => file.size > maxFileSize);
    if (oversizedFiles.length > 0) {
      setUploadState({
        loading: false,
        error: `Files too large. Maximum size: ${(maxFileSize / 1024 / 1024).toFixed(1)}MB`,
        success: null
      });
      return;
    }

    setSelectedFiles(files);
    setUploadState({ loading: false, error: null, success: null });
  }, [maxFiles, maxFileSize]);

  const handleRemoveFile = useCallback((index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  }, []);

  const handleUpload = async () => {
    if (selectedFiles.length === 0) return;

    setUploadState({ loading: true, error: null, success: null });

    try {
      const uploadPromises = selectedFiles.map(file => 
        evidenceService.uploadFile(file, null)
      );

      const results = await Promise.all(uploadPromises);
      
      setUploadedFiles(prev => [...prev, ...results]);
      setSelectedFiles([]);
      
      setUploadState({
        loading: false,
        error: null,
        success: `Successfully uploaded ${results.length} file(s)`
      });

      // Call success callback
      if (onUploadComplete) {
        onUploadComplete(results);
      }

      // Clear success message after 3 seconds
      setTimeout(() => {
        setUploadState(prev => ({ ...prev, success: null }));
      }, 3000);

    } catch (error) {
      const errorMessage = error.message || 'Failed to upload files';
      setUploadState({
        loading: false,
        error: errorMessage,
        success: null
      });

      // Call error callback
      if (onUploadError) {
        onUploadError(error);
      }
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box>
      {/* File Selection */}
      <Box sx={{ mb: 2 }}>
        <input
          accept={acceptedFileTypes}
          style={{ display: 'none' }}
          id="file-upload-input"
          multiple={maxFiles > 1}
          type="file"
          onChange={handleFileSelect}
        />
        <label htmlFor="file-upload-input">
          <Button
            variant="outlined"
            component="span"
            startIcon={<CloudUploadIcon />}
            disabled={uploadState.loading}
            fullWidth
          >
            {uploadState.loading ? 'Uploading...' : 'Select Files'}
          </Button>
        </label>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
          Maximum {maxFiles} files, {(maxFileSize / 1024 / 1024).toFixed(1)}MB each
        </Typography>
      </Box>

      {/* Selected Files Preview */}
      {selectedFiles.length > 0 && showPreview && (
        <Paper variant="outlined" sx={{ p: 2, mb: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Selected Files ({selectedFiles.length})
          </Typography>
          <List dense>
            {selectedFiles.map((file, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <FileIcon />
                </ListItemIcon>
                <ListItemText
                  primary={file.name}
                  secondary={formatFileSize(file.size)}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => handleRemoveFile(index)}
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={uploadState.loading}
            startIcon={uploadState.loading ? <CircularProgress size={20} /> : <AttachFileIcon />}
            sx={{ mt: 1 }}
          >
            {uploadState.loading ? 'Uploading...' : 'Upload Files'}
          </Button>
        </Paper>
      )}

      {/* Upload Status Messages */}
      {uploadState.error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {uploadState.error}
        </Alert>
      )}
      
      {uploadState.success && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {uploadState.success}
        </Alert>
      )}

      {/* Uploaded Files List */}
      {uploadedFiles.length > 0 && showPreview && (
        <Paper variant="outlined" sx={{ p: 2 }}>
          <Typography variant="subtitle2" gutterBottom>
            Uploaded Files ({uploadedFiles.length})
          </Typography>
          <List dense>
            {uploadedFiles.map((file, index) => (
              <ListItem key={index}>
                <ListItemIcon>
                  <FileIcon color="success" />
                </ListItemIcon>
                <ListItemText
                  primary={file.name || `File ${index + 1}`}
                  secondary={
                    <Box sx={{ display: 'flex', gap: 1, mt: 0.5 }}>
                      <Chip label="Uploaded" size="small" color="success" variant="outlined" />
                      {file.id && (
                        <Chip label={`ID: ${file.id}`} size="small" variant="outlined" />
                      )}
                    </Box>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      )}
    </Box>
  );
};

export default FileUpload;