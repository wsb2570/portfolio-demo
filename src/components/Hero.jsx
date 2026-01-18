import React from 'react';
import { Box, Typography, Button, Container } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile_img.jpeg';
import SpaceBackground from './SpaceBackground';

const Hero = () => {
  return (
    <Box
      sx={{
        height: '100vh',
        backgroundColor: '#050a1a', // 깊은 어둠의 배경색
        color: 'white',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Three.js Background */}
      <SpaceBackground />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid2 container spacing={4} alignItems="center">
          <Grid2 size={{ xs: 12, md: 8 }}>
            {/* 상단 바로가기 버튼군 (Quick Navigation Buttons) */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Box sx={{ mb: 4, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                {['About', 'Skills', 'Projects', 'Guestbook'].map((item) => (
                  <Button
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    size="small"
                    sx={{
                      color: 'white',
                      borderColor: 'rgba(255,255,255,0.2)',
                      borderRadius: '50px',
                      px: 2,
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      border: '1px solid',
                      '&:hover': {
                        bgcolor: 'rgba(255,255,255,0.1)',
                        borderColor: 'white'
                      }
                    }}
                  >
                    # {item}
                  </Button>
                ))}
              </Box>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="h1" component="h1" gutterBottom sx={{ 
                fontWeight: 900, 
                fontSize: { xs: '3rem', md: '4.5rem' },
                lineHeight: 1.1,
                mb: 3
              }}>
                Hello, I'm <br />
                <span style={{ color: '#1976d2' }}>[Name]</span>
              </Typography>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Typography variant="h4" sx={{ mb: 5, opacity: 0.8, fontWeight: 400, fontSize: { xs: '1.2rem', md: '1.8rem' } }}>
                사용자 경험을 디자인하는 프론트엔드 엔지니어입니다.
              </Typography>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                <Button 
                  variant="contained" 
                  color="primary" 
                  size="large"
                  sx={{ 
                    px: 4, 
                    py: 1.5, 
                    fontSize: '1.1rem', 
                    fontWeight: 'bold',
                    boxShadow: '0 0 20px rgba(25, 118, 210, 0.4)'
                  }}
                  href="#projects"
                >
                  프로젝트 보기
                </Button>
                <Button 
                  variant="outlined" 
                  color="inherit" 
                  size="large"
                  sx={{ 
                    px: 4, 
                    py: 1.5, 
                    fontSize: '1.1rem', 
                    fontWeight: 'bold',
                    borderColor: 'rgba(255,255,255,0.3)',
                    '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                  }}
                  href="#about"
                >
                  자기소개
                </Button>
              </Box>
            </motion.div>

            {/* Quick Navigation Chips */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 1, delay: 1 }}
            >
              <Box sx={{ mt: 6, display: 'flex', alignItems: 'center', gap: 2 }}>
                <Typography variant="body2" sx={{ fontWeight: 'bold', letterSpacing: 1 }}>QUICK LINKS:</Typography>
                {['SKILLS', 'GUESTBOOK', 'CONTACT'].map((text) => (
                  <Button 
                    key={text}
                    href={`#${text.toLowerCase()}`}
                    sx={{ 
                      color: 'white', 
                      fontSize: '0.75rem', 
                      minWidth: 'auto', 
                      p: 0, 
                      opacity: 0.6,
                      '&:hover': { opacity: 1, bgcolor: 'transparent', textDecoration: 'underline' }
                    }}
                  >
                    {text}
                  </Button>
                ))}
              </Box>
            </motion.div>
          </Grid2>
          
          <Grid2 size={{ xs: 12, md: 4 }} sx={{ display: { xs: 'none', md: 'block' } }}>
             <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <Box
                component="img"
                src={profileImg}
                alt="Profile Visual"
                sx={{
                  width: '100%',
                  maxWidth: 400,
                  aspectRatio: '1/1',
                  objectFit: 'cover',
                  borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                  boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                  border: '4px solid rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(5px)',
                }}
              />
            </motion.div>
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
};

export default Hero;
