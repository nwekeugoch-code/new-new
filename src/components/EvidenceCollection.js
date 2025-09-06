import React, { useState } from 'react';
import { 
  Box, 
  Typography, 
  TextField, 
  InputAdornment,
  IconButton,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  DialogContentText
} from '@mui/material';
import { 
  Search as SearchIcon,
  Add as AddIcon,
  FilterList as FilterListIcon,
  AttachFile as AttachFileIcon
} from '@mui/icons-material';
import EvidenceItem from './EvidenceItem';

// Mock data for evidence items
const mockEvidence = [
  {
    id: 1,
    title: 'Staff Training Records',
    description: 'Annual safeguarding training completion records for all clinical staff members showing 98% compliance rate.',
    tags: ['Good Evidence', 'Staff Training', 'Safeguarding'],
    relatedTo: 'Safe - S1.1',
    dateAdded: '15 May 2023',
    attachments: 3,
    comments: 2,
    links: 1
  },
  {
    id: 2,
    title: 'Patient Feedback Survey Results',
    description: 'Quarterly patient experience survey showing satisfaction scores across different departments and services.',
    tags: ['Requires Improvement', 'Patient Experience', 'Feedback'],
    relatedTo: 'Caring - C2.3',
    dateAdded: '2 June 2023',
    attachments: 1,
    comments: 5,
    links: 2
  },
  {
    id: 3,
    title: 'Clinical Audit Report',
    description: 'Comprehensive audit of medication management processes showing adherence to protocols and areas for improvement.',
    tags: ['Good Evidence', 'Clinical Audit', 'Medication'],
    relatedTo: 'Effective - E1.2',
    dateAdded: '10 June 2023',
    attachments: 2,
    comments: 0,
    links: 3
  },
  {
    id: 4,
    title: 'Staff Rota and Coverage Analysis',
    description: 'Six-month analysis of staffing levels across all shifts showing adequate coverage and contingency planning.',
    tags: ['Good Evidence', 'Staffing', 'Resource Management'],
    relatedTo: 'Well-led - W3.4',
    dateAdded: '22 June 2023',
    attachments: 4,
    comments: 3,
    links: 0
  }
];

const EvidenceCollection = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [openAddDialog, setOpenAddDialog] = useState(false);
  
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  
  const handleFilterChange = (event) => {
    setFilterCategory(event.target.value);
  };
  
  const handleAddDialogOpen = () => {
    setOpenAddDialog(true);
  };
  
  const handleAddDialogClose = () => {
    setOpenAddDialog(false);
  };
  
  // Filter evidence based on search term and category
  const filteredEvidence = mockEvidence.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterCategory === 'all') return matchesSearch;
    
    return matchesSearch && item.relatedTo.toLowerCase().includes(filterCategory.toLowerCase());
  });

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h5" component="h2" sx={{ fontWeight: 600 }}>
          Evidence Collection
        </Typography>
        <Button 
          variant="contained" 
          startIcon={<AddIcon />}
          onClick={handleAddDialogOpen}
        >
          Add Evidence
        </Button>
      </Box>
      
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} md={8}>
          <TextField
            fullWidth
            placeholder="Search evidence..."
            value={searchTerm}
            onChange={handleSearchChange}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            size="small"
            variant="outlined"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <FormControl fullWidth size="small">
            <InputLabel id="filter-category-label">Filter by Category</InputLabel>
            <Select
              labelId="filter-category-label"
              value={filterCategory}
              label="Filter by Category"
              onChange={handleFilterChange}
              startAdornment={
                <InputAdornment position="start">
                  <FilterListIcon />
                </InputAdornment>
              }
            >
              <MenuItem value="all">All Categories</MenuItem>
              <MenuItem value="safe">Safe</MenuItem>
              <MenuItem value="effective">Effective</MenuItem>
              <MenuItem value="caring">Caring</MenuItem>
              <MenuItem value="responsive">Responsive</MenuItem>
              <MenuItem value="well-led">Well-led</MenuItem>
            </Select>
          </FormControl>
        </Grid>
      </Grid>
      
      <Divider sx={{ mb: 3 }} />
      
      <Box>
        {filteredEvidence.length > 0 ? (
          filteredEvidence.map(item => (
            <EvidenceItem key={item.id} evidence={item} />
          ))
        ) : (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="body1" color="text.secondary">
              No evidence found matching your criteria.
            </Typography>
          </Box>
        )}
      </Box>
      
      {/* Add Evidence Dialog */}
      <Dialog open={openAddDialog} onClose={handleAddDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>Add New Evidence</DialogTitle>
        <DialogContent>
          <DialogContentText sx={{ mb: 2 }}>
            Add details about your evidence. Be specific and include relevant information that demonstrates compliance with CQC quality statements.
          </DialogContentText>
          
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                label="Evidence Title"
                fullWidth
                required
                margin="normal"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                label="Description"
                fullWidth
                required
                multiline
                rows={4}
                margin="normal"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth margin="normal">
                <InputLabel>Related To</InputLabel>
                <Select label="Related To">
                  <MenuItem value="S1.1">Safe - S1.1</MenuItem>
                  <MenuItem value="S1.2">Safe - S1.2</MenuItem>
                  <MenuItem value="E1.1">Effective - E1.1</MenuItem>
                  <MenuItem value="E1.2">Effective - E1.2</MenuItem>
                  <MenuItem value="C1.1">Caring - C1.1</MenuItem>
                  <MenuItem value="C1.2">Caring - C1.2</MenuItem>
                  <MenuItem value="R1.1">Responsive - R1.1</MenuItem>
                  <MenuItem value="R1.2">Responsive - R1.2</MenuItem>
                  <MenuItem value="W1.1">Well-led - W1.1</MenuItem>
                  <MenuItem value="W1.2">Well-led - W1.2</MenuItem>
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                label="Tags (comma separated)"
                fullWidth
                margin="normal"
                placeholder="e.g., Staff Training, Good Evidence"
              />
            </Grid>
            <Grid item xs={12}>
              <Button
                variant="outlined"
                component="label"
                startIcon={<AttachFileIcon />}
                sx={{ mt: 1 }}
              >
                Attach Files
                <input type="file" hidden multiple />
              </Button>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddDialogClose}>Cancel</Button>
          <Button variant="contained" onClick={handleAddDialogClose}>Add Evidence</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EvidenceCollection;