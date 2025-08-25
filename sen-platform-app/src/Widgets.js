import * as React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';

export default function Widgets() {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <Grid container spacing={2}>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="h5">Widget 1</Typography>
            <Typography variant="h3">150</Typography>
            <Typography variant="body2">Sample Data</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="h5">Widget 2</Typography>
            <Typography variant="h3">250</Typography>
            <Typography variant="body2">Sample Data</Typography>
          </Paper>
        </Grid>
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 2, textAlign: 'center', color: 'text.secondary' }}>
            <Typography variant="h5">Widget 3</Typography>
            <Typography variant="h3">350</Typography>
            <Typography variant="body2">Sample Data</Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}
