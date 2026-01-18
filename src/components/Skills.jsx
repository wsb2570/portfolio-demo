import React from 'react';
import { Box, Typography, Container, Chip, Paper } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { motion } from 'framer-motion';

const skillsData = [
  { category: "Frontend Core", items: ["React", "TypeScript", "JavaScript (ES6+)", "HTML5/CSS3"] },
  { category: "State Management", items: ["Redux Toolkit", "Recoil", "React Query", "Zustand"] },
  { category: "UI & Styling", items: ["Material UI (MUI)", "Tailwind CSS", "Emotion", "Framer Motion"] },
  { category: "Backend & DevOps", items: ["Node.js", "Express", "Next.js", "AWS (S3, CloudFront)"] },
  { category: "Tools", items: ["Git/GitHub", "Jira", "Figma", "Slack"] }
];

const Skills = () => {
  return (
    <Box id="skills" sx={{ py: 10, bgcolor: 'secondary.main' }}>
      <Container maxWidth="lg">
        <Typography 
            variant="h4" 
            component="h2" 
            align="center" 
            gutterBottom 
            fontWeight="bold" 
            color="primary"
            sx={{ mb: 6 }}
        >
          Skills
        </Typography>

        <Grid2 container spacing={3}>
          {skillsData.map((group, index) => (
            <Grid2 size={{ xs: 12, md: 6 }} key={group.category}>
               <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Paper 
                    elevation={0} 
                    sx={{ 
                        p: 3, 
                        height: '100%', 
                        borderRadius: 3,
                        border: '1px solid rgba(0,0,0,0.05)'
                    }}
                >
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600, mb: 2 }}>
                    {group.category}
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {group.items.map((item) => (
                      <Chip 
                        key={item} 
                        label={item} 
                        color="primary" 
                        variant="outlined" 
                        sx={{ fontWeight: 500 }}
                      />
                    ))}
                  </Box>
                </Paper>
              </motion.div>
            </Grid2>
          ))}
        </Grid2>
      </Container>
    </Box>
  );
};

export default Skills;
