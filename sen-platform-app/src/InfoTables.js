import * as React from 'react';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { favoritePagesData, recentPagesData } from './data';

function createTable(title, data) {
  return (
    <TableContainer component={Paper}>
      <Typography variant="h6" component="div" sx={{ p: 2 }}>
        {title}
      </Typography>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        <TableHead>
          <TableRow>
            <TableCell>ID</TableCell>
            <TableCell>Page</TableCell>
            <TableCell>Last Visited</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id}>
              <TableCell component="th" scope="row">
                {row.id}
              </TableCell>
              <TableCell>{row.page}</TableCell>
              <TableCell>{row.lastVisited}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default function InfoTables() {
  return (
    <Grid container spacing={4}>
      <Grid item xs={12} md={6}>
        {createTable('My Favourite Pages', favoritePagesData)}
      </Grid>
      <Grid item xs={12} md={6}>
        {createTable('Recently Visited Pages', recentPagesData)}
      </Grid>
    </Grid>
  );
}
