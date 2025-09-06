import React, { useState } from 'react';
import {
  Box,
  Typography,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  Button,
  Divider,
  Paper,
  Grid,
  CircularProgress
} from '@mui/material';
import {
  PictureAsPdf as PdfIcon,
  TableChart as ExcelIcon,
  Description as WordIcon,
  Print as PrintIcon
} from '@mui/icons-material';

const ReportExportOptions = ({ onExport, loading }) => {
  const [exportFormat, setExportFormat] = useState('pdf');
  const [options, setOptions] = useState({
    includeCharts: true,
    includeAppendices: true,
    highQuality: true,
    compressImages: false,
    includeWatermark: false,
    password: false,
    includeBranding: true
  });

  const handleFormatChange = (event) => {
    setExportFormat(event.target.value);
  };

  const handleOptionChange = (option) => {
    setOptions(prev => ({
      ...prev,
      [option]: !prev[option]
    }));
  };

  const handleExport = () => {
    onExport({
      format: exportFormat,
      options
    });
  };

  return (
    <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
      <Typography variant="h6" gutterBottom>
        Export Options
      </Typography>
      <Divider sx={{ mb: 3 }} />

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" gutterBottom>
            Format
          </Typography>
          
          <FormControl component="fieldset">
            <RadioGroup
              aria-label="export-format"
              name="export-format"
              value={exportFormat}
              onChange={handleFormatChange}
            >
              <FormControlLabel 
                value="pdf" 
                control={<Radio />} 
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PdfIcon sx={{ mr: 1 }} />
                    PDF Document
                  </Box>
                } 
              />
              <FormControlLabel 
                value="excel" 
                control={<Radio />} 
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <ExcelIcon sx={{ mr: 1 }} />
                    Excel Spreadsheet
                  </Box>
                } 
              />
              <FormControlLabel 
                value="word" 
                control={<Radio />} 
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <WordIcon sx={{ mr: 1 }} />
                    Word Document
                  </Box>
                } 
              />
              <FormControlLabel 
                value="print" 
                control={<Radio />} 
                label={
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <PrintIcon sx={{ mr: 1 }} />
                    Print Ready
                  </Box>
                } 
              />
            </RadioGroup>
          </FormControl>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="subtitle1" gutterBottom>
            Options
          </Typography>
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.includeCharts}
                onChange={() => handleOptionChange('includeCharts')}
              />
            }
            label="Include charts and graphs"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.includeAppendices}
                onChange={() => handleOptionChange('includeAppendices')}
              />
            }
            label="Include appendices"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.highQuality}
                onChange={() => handleOptionChange('highQuality')}
              />
            }
            label="High quality output"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.compressImages}
                onChange={() => handleOptionChange('compressImages')}
              />
            }
            label="Compress images"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.includeWatermark}
                onChange={() => handleOptionChange('includeWatermark')}
              />
            }
            label="Include watermark"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.password}
                onChange={() => handleOptionChange('password')}
              />
            }
            label="Password protect document"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={options.includeBranding}
                onChange={() => handleOptionChange('includeBranding')}
              />
            }
            label="Include organization branding"
          />
        </Grid>
      </Grid>

      <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
        <Button
          variant="contained"
          color="primary"
          onClick={handleExport}
          disabled={loading}
          startIcon={
            exportFormat === 'pdf' ? <PdfIcon /> :
            exportFormat === 'excel' ? <ExcelIcon /> :
            exportFormat === 'word' ? <WordIcon /> :
            <PrintIcon />
          }
        >
          {loading ? (
            <>
              <CircularProgress size={24} sx={{ mr: 1 }} color="inherit" />
              Exporting...
            </>
          ) : (
            `Export as ${exportFormat.toUpperCase()}`
          )}
        </Button>
      </Box>
    </Paper>
  );
};

export default ReportExportOptions;