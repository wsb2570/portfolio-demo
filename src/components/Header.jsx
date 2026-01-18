import React, { useState, useEffect } from 'react';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';

const navItems = [
  { name: 'HOME', href: '#home' },
  { name: 'ABOUT', href: '#about' },
  { name: 'SKILLS', href: '#skills' },
  { name: 'PROJECTS', href: '#projects' },
  { name: 'CONTACT', href: '#contact' },
  { name: 'GUESTBOOK', href: '#guestbook' }
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AppBar 
      position="fixed" 
      sx={{ 
        // 플로팅 효과를 위한 핵심 스타일링
        top: scrolled ? '20px' : '0',
        left: '50%',
        transform: 'translateX(-50%)',
        width: scrolled ? 'calc(100% - 40px)' : '100%',
        maxWidth: scrolled ? 'lg' : '100%',
        borderRadius: scrolled ? '50px' : '0',
        
        // 고급스러운 Glassmorphism 효과
        bgcolor: scrolled ? 'rgba(5, 10, 26, 0.4)' : 'transparent', 
        backdropFilter: scrolled ? 'blur(12px) saturate(180%)' : 'none',
        border: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
        boxShadow: scrolled ? '0 8px 32px rgba(0, 0, 0, 0.3)' : 'none',
        
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        backgroundImage: 'none',
        zIndex: 1100,
      }}
    >
      <Container maxWidth="lg">
        <Toolbar sx={{ 
          justifyContent: 'space-between', 
          minHeight: scrolled ? '56px !important' : '70px !important',
          transition: 'all 0.4s ease',
          px: { xs: 2, md: 3 }
        }}>
          <Typography 
            variant="h6" 
            component="a" 
            href="#home"
            sx={{ 
              fontWeight: 900, 
              textDecoration: 'none', 
              color: 'white',
              letterSpacing: '-0.5px',
              fontSize: scrolled ? '1.2rem' : '1.5rem',
              transition: 'all 0.4s ease'
            }}
          >
            PORTFOLIO
          </Typography>
          
          <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
            {navItems.map((item) => (
              <Button 
                key={item.name} 
                href={item.href} 
                sx={{ 
                  color: 'white', 
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  borderRadius: '20px',
                  px: 2,
                  '&:hover': {
                    color: 'primary.main',
                    bgcolor: 'rgba(255, 255, 255, 0.05)'
                  }
                }}
              >
                {item.name}
              </Button>
            ))}
          </Box>

          {/* Mobile CTA */}
          <Button 
            variant="contained" 
            size="small" 
            href="#contact"
            sx={{ 
              display: { md: 'none' },
              borderRadius: '20px',
              fontWeight: 'bold'
            }}
          >
            Contact
          </Button>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
