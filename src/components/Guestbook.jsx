import React, { useState } from 'react';
import { Box, Typography, Container, TextField, Button, List, ListItem, ListItemText, ListItemAvatar, Avatar, Paper } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { Send } from '@mui/icons-material';

const initialMessages = [
  { id: 1, name: "익명", text: "포트폴리오가 깔끔하고 멋지네요! 잘 보고 갑니다.", date: "2026.01.18" },
  { id: 2, name: "채용 담당자", text: "프로젝트 경험이 인상적입니다. 연락드리겠습니다.", date: "2026.01.17" },
];

const Guestbook = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [input, setInput] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      id: Date.now(),
      name: "방문자",
      text: input,
      date: new Date().toLocaleDateString('ko-KR'),
    };

    setMessages([newMessage, ...messages]);
    setInput("");
  };

  return (
    <Box id="guestbook" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Typography 
          variant="h4" 
          component="h2" 
          align="center" 
          gutterBottom 
          fontWeight="bold" 
          color="primary"
          sx={{ mb: 6 }}
        >
          Guestbook
        </Typography>

        <Paper elevation={0} sx={{ p: 4, borderRadius: 3, border: '1px solid #eee' }}>
          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', gap: 2, mb: 4 }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="방명록을 남겨주세요..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              size="small"
            />
            <Button 
              type="submit" 
              variant="contained" 
              endIcon={<Send />}
              disabled={!input.trim()}
            >
              등록
            </Button>
          </Box>

          <List>
            {messages.map((msg) => (
              <ListItem key={msg.id} alignItems="flex-start" sx={{ px: 0 }}>
                <ListItemAvatar>
                  <Avatar sx={{ bgcolor: 'primary.light' }}>
                    {msg.name[0]}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {msg.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {msg.date}
                      </Typography>
                    </Box>
                  }
                  secondary={
                    <Typography
                      component="span"
                      variant="body2"
                      color="text.primary"
                      sx={{ display: 'block', mt: 0.5 }}
                    >
                      {msg.text}
                    </Typography>
                  }
                />
              </ListItem>
            ))}
          </List>
        </Paper>
      </Container>
    </Box>
  );
};

export default Guestbook;
