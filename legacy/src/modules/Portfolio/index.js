import { Box, Chip, Container, Dialog, Grid, IconButton, Stack, Typography } from '@mui/material';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { motion } from 'framer-motion';
import { cardsArray } from './Portfolio.data';
import PortfolioCard from '../../components/Cards/PortfolioCard/PortfolioCard';
import usePortfolio from './usePortfolio';

const Portfolio = () => {
  const { open, handleClose, currentIndex, handleClickOpen } = usePortfolio();
  const currentProject = currentIndex !== null ? cardsArray[currentIndex] : null;

  return (
    <Container className="section-shell">
      <Box className="section-panel">
        <Box className="section-panel-inner">
          <Box className="section-heading">
            <span className="section-chip">Portfolio</span>
            <Typography variant="h2">Selected work built to feel structured, modern, and presentation-ready.</Typography>
            <Typography>
              These projects show the kind of interface work I enjoy most: clear hierarchy, thoughtful motion, responsive behavior, and a visual standard that feels current.
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {cardsArray.map((item, index) => (
              <Grid item xs={12} md={6} lg={4} key={item.title} onClick={() => handleClickOpen(index)}>
                <motion.div
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  style={{ height: '100%', cursor: 'pointer' }}
                >
                  <PortfolioCard
                    logo={item.img}
                    title={item.title}
                    category={item.category}
                    summary={item.summary}
                  />
                </motion.div>
              </Grid>
            ))}
          </Grid>

          {currentProject ? (
            <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth className="project-dialog">
              <Box sx={{ p: { xs: 2, md: 3 } }}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2} sx={{ mb: 2 }}>
                  <Box>
                    <Typography variant="h4" sx={{ mb: 1 }}>
                      {currentProject.title}
                    </Typography>
                    <Typography variant="body1" sx={{ color: 'text.secondary', maxWidth: 700, lineHeight: 1.8 }}>
                      {currentProject.summary}
                    </Typography>
                  </Box>
                  <IconButton onClick={handleClose} sx={{ border: '1px solid rgba(151,164,192,0.18)' }}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Stack>

                <Stack direction="row" gap={1} flexWrap="wrap" sx={{ mb: 2.5 }}>
                  {currentProject.stack.map((item) => (
                    <Chip
                      key={item}
                      label={item}
                      sx={{
                        color: 'primary.main',
                        background: 'rgba(139, 211, 221, 0.08)',
                        border: '1px solid rgba(139, 211, 221, 0.12)',
                      }}
                    />
                  ))}
                </Stack>

                <Box sx={{ borderRadius: 5, overflow: 'hidden', border: '1px solid rgba(151,164,192,0.16)' }}>
                  <img src={currentProject.img} alt={currentProject.title} style={{ width: '100%', display: 'block' }} />
                </Box>
              </Box>
            </Dialog>
          ) : null}
        </Box>
      </Box>
    </Container>
  );
};

export default Portfolio;
