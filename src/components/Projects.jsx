import React from 'react';
import { Box, Typography, Container, Card, CardContent, CardMedia, CardActions, Button, Chip } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { motion } from 'framer-motion';

const projects = [
  {
    title: "E-commerce 대시보드",
    description: "매출 데이터 시각화 및 재고 관리를 위한 관리자 페이지입니다. Recharts를 활용해 다양한 차트를 구현하였고, 다크 모드를 지원합니다.",
    tags: ["React", "TypeScript", "Recharts", "MUI"],
    image: "https://via.placeholder.com/600x350/1976d2/ffffff?text=Admin+Dashboard"
  },
  {
    title: "핀테크 모바일 웹",
    description: "사용자 친화적인 송금 및 자산 관리 서비스입니다. Framer Motion을 활용한 부드러운 페이지 전환과 복잡한 폼 상태 관리가 특징입니다.",
    tags: ["React", "React Query", "Framer Motion"],
    image: "https://via.placeholder.com/600x350/004ba0/ffffff?text=Fintech+App"
  },
  {
    title: "여행 예약 플랫폼",
    description: "실시간 항공권 검색 및 숙소 예약 서비스입니다. 대용량 데이터 필터링 성능 최적화와 구글 맵 API 연동을 담당했습니다.",
    tags: ["Next.js", "Zustand", "Google Maps API"],
    image: "https://via.placeholder.com/600x350/42a5f5/ffffff?text=Travel+Platform"
  },
  {
    title: "기업 소개 랜딩 페이지",
    description: "스타트업의 기업 가치를 전달하는 반응형 웹사이트입니다. SEO 최적화와 웹 접근성 가이드라인(WCAG)을 100% 준수하여 제작되었습니다.",
    tags: ["Gatsby", "Emotion", "SEO"],
    image: "https://via.placeholder.com/600x350/63a4ff/ffffff?text=Corporate+Site"
  }
];

const Projects = () => {
  return (
    <Box id="projects" sx={{ py: 10, bgcolor: 'background.default' }}>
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
          Selected Projects
        </Typography>

        <Grid2 container spacing={4}>
          {projects.map((project, index) => (
            <Grid2 size={{ xs: 12, md: 6 }} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  display: 'flex', 
                  flexDirection: 'column',
                  borderRadius: 4,
                  border: '1px solid #eee',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': {
                    borderColor: 'primary.main',
                    transform: 'translateY(-8px)'
                  }
                }}>
                  <Box sx={{ overflow: 'hidden' }}>
                    <CardMedia
                      component="img"
                      height="280"
                      image={project.image}
                      alt={project.title}
                      sx={{ transition: 'transform 0.6s ease', '&:hover': { transform: 'scale(1.05)' } }}
                    />
                  </Box>
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography variant="h5" component="h3" gutterBottom fontWeight="800">
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7, fontSize: '1rem' }}>
                      {project.description}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {project.tags.map(tag => (
                        <Chip 
                          key={tag} 
                          label={tag} 
                          size="small" 
                          variant="outlined"
                          sx={{ borderRadius: 1, fontWeight: 600, fontSize: '0.75rem' }} 
                        />
                      ))}
                    </Box>
                  </CardContent>
                  <CardActions sx={{ px: 3, pb: 3 }}>
                    <Button variant="contained" disableElevation size="medium" sx={{ fontWeight: 'bold' }}>Live Demo</Button>
                    <Button variant="outlined" size="medium" sx={{ fontWeight: 'bold' }}>GitHub</Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid2>
          ))}
        </Grid2>
      </Container>
    </Box>
  );
};

export default Projects;
