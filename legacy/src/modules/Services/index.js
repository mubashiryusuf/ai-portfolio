import { Box, Container, Grid, Typography } from '@mui/material';
import { motion } from 'framer-motion';
import { cardsArray } from './services.data';
import CommonCard from '../../components/Cards/CommonCard';

const Services = () => {
  return (
    <Container className="section-shell">
      <Box className="section-panel">
        <Box className="section-panel-inner">
          <Box className="section-heading">
            <span className="section-chip">Services</span>
            <Typography variant="h2">Focused frontend services for teams that need cleaner interfaces and stronger product presence.</Typography>
            <Typography>
              I help startups and businesses launch product surfaces that look sharp, communicate clearly, and hold up across mobile and desktop.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {cardsArray.map((item, index) => (
              <Grid item xs={12} md={6} lg={4} key={item.title}>
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.05 }}
                  style={{ height: '100%' }}
                >
                  <CommonCard
                    title={item.title}
                    logo={item.logo}
                    eyebrow={item.eyebrow}
                    description={item.desc}
                  />
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Services;
