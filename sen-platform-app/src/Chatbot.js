import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import ChatIcon from '@mui/icons-material/Chat';

export default function Chatbot() {
  return (
    <Box sx={{ p: 2, border: '1px dashed grey', borderRadius: 2, textAlign: 'center' }}>
      <Avatar sx={{ m: 'auto', bgcolor: 'primary.main' }}>
        <ChatIcon />
      </Avatar>
      <Typography variant="h6" sx={{ mt: 2 }}>
        Chatbot
      </Typography>
      <Typography variant="body2" sx={{ mt: 1 }}>
        This is a placeholder for the chatbot.
      </Typography>
    </Box>
  );
}
