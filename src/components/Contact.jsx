import React from 'react';
import { Box, Typography, Container, TextField, Button, IconButton } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { GitHub, LinkedIn, Email } from '@mui/icons-material';

const Contact = () => {
  return (
    <Box id="contact" sx={{ py: 10, bgcolor: 'secondary.main' }}>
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
          Contact Me
        </Typography>

        <Grid2 container spacing={4} justifyContent="center">
          <Grid2 size={{ xs: 12, md: 6 }}>
            <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <Typography variant="h6" gutterBottom fontWeight="bold">
                함께 일하고 싶으신가요?
              </Typography>
              <Typography variant="body1" paragraph color="text.secondary">
                새로운 프로젝트, 기술적인 고민, 혹은 가벼운 커피챗도 환영합니다.<br />
                언제든 편하게 연락 주세요.
              </Typography>
              
              <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
                <IconButton color="primary" size="large" aria-label="Email">
                  <Email fontSize="large" />
                </IconButton>
                <IconButton color="primary" size="large" aria-label="LinkedIn">
                  <LinkedIn fontSize="large" />
                </IconButton>
                <IconButton color="primary" size="large" aria-label="GitHub">
                  <GitHub fontSize="large" />
                </IconButton>
              </Box>
            </Box>
          </Grid2>

          <Grid2 size={{ xs: 12, md: 6 }}>
            <Box component="form" noValidate autoComplete="off" sx={{ bgcolor: 'white', p: 4, borderRadius: 3, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}>
              <Grid2 container spacing={2}>
                <Grid2 size={12}>
                  <TextField fullWidth label="이름" variant="outlined" />
                </Grid2>
                <Grid2 size={12}>
                  <TextField fullWidth label="이메일" variant="outlined" />
                </Grid2>
                <Grid2 size={12}>
                  <TextField 
                    fullWidth 
                    label="메시지" 
                    variant="outlined" 
                    multiline 
                    rows={4} 
                  />
                </Grid2>
                <Grid2 size={12}>
                  <Button variant="contained" color="primary" fullWidth size="large">
                    보내기
                  </Button>
                </Grid2>
              </Grid2>
            </Box>
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
};

export default Contact;
