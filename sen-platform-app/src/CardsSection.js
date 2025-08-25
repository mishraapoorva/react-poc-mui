import * as React from 'react';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { cardData } from './data';

export default function CardsSection() {
  const [selectedCard, setSelectedCard] = React.useState(null);

  const handleCardClick = (title) => {
    setSelectedCard(title);
  };

  const selectedData = cardData.find((card) => card.title === selectedCard);

  return (
    <div>
      <Grid container spacing={2}>
        {cardData.map((card) => (
          <Grid item xs={12} sm={6} md={3} key={card.title}>
            <Card onClick={() => handleCardClick(card.title)}>
              <CardActionArea>
                <CardMedia
                  component="img"
                  height="140"
                  image={card.image}
                  alt={card.title}
                />
                <CardContent>
                  <Typography gutterBottom variant="h5" component="div">
                    {card.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      {selectedData && (
        <TableContainer component={Paper} sx={{ mt: 4 }}>
          <Typography variant="h6" component="div" sx={{ p: 2 }}>
            All Apps related to {selectedData.title}
          </Typography>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Category</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {selectedData.apps.map((app) => (
                <TableRow key={app.id}>
                  <TableCell component="th" scope="row">
                    {app.id}
                  </TableCell>
                  <TableCell>{app.name}</TableCell>
                  <TableCell>{app.category}</TableCell>
                  <TableCell>{app.status}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </div>
  );
}
