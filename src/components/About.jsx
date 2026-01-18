import React from 'react';
import { Box, Typography, Container, Avatar } from '@mui/material';
import Grid2 from '@mui/material/Grid';
import { motion } from 'framer-motion';
import profileImg from '../assets/profile_img.jpeg';

const About = () => {
  return (
    <Box id="about" sx={{ py: 10, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Grid2 container spacing={6} alignItems="center">
          {/* Avatar Area */}
          <Grid2 size={{ xs: 12, md: 5 }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                <Avatar
                  alt="Profile Picture"
                  src={profileImg}
                  sx={{
                    width: { xs: 280, md: 350 },
                    height: { xs: 280, md: 350 },
                    boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
                    border: '8px solid #ffffff',
                  }}
                />
              </Box>
            </motion.div>
          </Grid2>

          {/* Text Area */}
          <Grid2 size={{ xs: 12, md: 7 }}>
             <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Typography variant="h4" component="h2" gutterBottom color="primary" fontWeight="bold">
                About Me
              </Typography>
              <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
                "비즈니스의 성장을 돕는 개발자"
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary', fontSize: '1.1rem' }}>
                안녕하세요. 10년 차 프론트엔드 엔지니어 [이름]입니다.
                단순히 코드를 작성하는 것을 넘어, 사용자가 겪는 문제를 기술로 해결하고 
                비즈니스에 실질적인 가치를 더하는 것에 집중합니다.
              </Typography>
              <Typography variant="body1" paragraph sx={{ lineHeight: 1.8, color: 'text.secondary', fontSize: '1.1rem' }}>
                스타트업 초기 멤버로 시작해 대규모 트래픽을 처리하는 플랫폼까지 다양한 환경을 경험했습니다.
                최신 웹 표준과 접근성을 준수하며, 유지보수 가능한 클린 코드를 지향합니다.
                디자이너와의 원활한 협업을 위해 UI/UX에 대한 깊은 이해를 바탕으로 작업합니다.
              </Typography>
            </motion.div>
          </Grid2>
        </Grid2>
      </Container>
    </Box>
  );
};

export default About;
