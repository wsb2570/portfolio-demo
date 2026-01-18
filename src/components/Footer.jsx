import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Box component="footer" sx={{ py: 3, bgcolor: 'primary.main', color: 'white', textAlign: 'center' }}>
      <Typography variant="body2" sx={{ opacity: 0.8 }}>
        © 2026 Kim Name Portfolio. All rights reserved.
      </Typography>
    </Box>
  );
};

export default Footer;
