import React from 'react';
import { ThemeProvider, CssBaseline, Box } from '@mui/material';
import theme from './theme/theme';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Guestbook from './components/Guestbook';
import Footer from './components/Footer';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ bgcolor: 'background.default', minHeight: '100vh' }}>
        <Header />
        <Box id="home"><Hero /></Box>
        <Box id="about"><About /></Box>
        <Box id="skills"><Skills /></Box>
        <Box id="projects"><Projects /></Box>
        <Box id="contact"><Contact /></Box>
        <Box id="guestbook"><Guestbook /></Box>
        <Footer />
      </Box>
    </ThemeProvider>
  );
}

export default App;