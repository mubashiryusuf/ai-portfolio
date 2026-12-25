import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import ProgressBar from '../../components/ProgressBar';
import { skillsArray } from './skills.data';

const Skills = () => {
  return (
    <Container className="section-shell">
      <Box className="section-panel">
        <Box className="section-panel-inner">
          <Grid container spacing={4}>
            <Grid item xs={12} md={5}>
              <Box sx={{ position: 'sticky', top: 110 }}>
                <span className="section-chip">Skills</span>
                <Typography variant="h2" sx={{ mt: 2, mb: 2 }}>
                  A practical stack for modern interfaces, structured systems, and reliable delivery.
                </Typography>
                <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9, mb: 3 }}>
                  I focus on frontend tools that help me ship fast without making the product feel generic. The stack matters, but what matters more is how consistently it supports a clean experience.
                </Typography>
                <Stack spacing={1.2}>
                  {['Reusable systems', 'Clean interface logic', 'Responsive detail', 'API-ready thinking'].map((item) => (
                    <Box key={item} className="metric-pill" sx={{ width: 'fit-content' }}>
                      <Typography variant="body2" sx={{ fontWeight: 700 }}>
                        {item}
                      </Typography>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Grid>
            <Grid item xs={12} md={7}>
              <Stack spacing={2}>
                {skillsArray.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: index * 0.08 }}
                  >
                    <ProgressBar
                      value={item.skillPerct}
                      title={item.title}
                      detail={item.detail}
                      gradientStart="#6ee7f9"
                      gradientEnd={index % 2 === 0 ? '#7c93ff' : '#ffb86b'}
                    />
                  </motion.div>
                ))}
              </Stack>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Skills;
