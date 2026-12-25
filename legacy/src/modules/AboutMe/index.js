import { Box, Button, CardMedia, Container, Grid, Stack, Typography } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import { motion } from 'framer-motion';
import { scroller } from 'react-scroll';
import Profile2 from '../../assets/images/profile2.jpeg';
import { detailsArray } from './aboutMe.data';

const About = () => {
  const scrollToSection = (target) => {
    scroller.scrollTo(target, {
      duration: 500,
      smooth: true,
      offset: -90,
    });
  };

  return (
    <Container className="section-shell">
      <Box className="section-panel">
        <Box className="section-panel-inner">
          <Box className="section-heading">
            <span className="section-chip">About</span>
            <Typography variant="h2">I design and build web experiences that feel clear, credible, and easy to trust.</Typography>
            <Typography>
              My work sits between visual polish and engineering discipline, so the final product looks refined and still feels maintainable when it grows.
            </Typography>
          </Box>

          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            <Grid item xs={12} lg={5}>
              <motion.div
                initial={{ opacity: 0, x: -36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
              >
                <Box
                  className="glass-card"
                  sx={{ p: 2, borderRadius: '32px', maxWidth: 460, mx: 'auto', position: 'relative' }}
                >
                  <CardMedia
                    component="img"
                    image={Profile2}
                    alt="About Mubashir Yusuf"
                    sx={{
                      width: '100%',
                      aspectRatio: '4 / 4.6',
                      objectFit: 'cover',
                      borderRadius: '26px',
                    }}
                  />
                  <Box
                    sx={{
                      position: 'absolute',
                      right: 24,
                      bottom: 24,
                      px: 2,
                      py: 1.2,
                      borderRadius: 4,
                      background: 'rgba(11,16,32,0.84)',
                      border: '1px solid rgba(151,164,192,0.16)',
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '0.16em', textTransform: 'uppercase' }}>
                      Based in
                    </Typography>
                    <Typography variant="h6">Lahore, Pakistan</Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>

            <Grid item xs={12} lg={7}>
              <motion.div
                initial={{ opacity: 0, x: 36 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
              >
                <Stack spacing={2.5}>
                  <Typography variant="h3">Turning product ideas into interfaces people understand quickly.</Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                    I focus on the parts of frontend work that change how a company is perceived: visual hierarchy, responsive behavior, interaction quality, and code structure that stays clean under pressure.
                  </Typography>
                  <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.9 }}>
                    Whether it is a landing page, dashboard, or business platform, I try to make every screen feel intentional. The goal is not extra decoration. It is clarity, momentum, and trust.
                  </Typography>

                  <Grid container spacing={2}>
                    {detailsArray.map((item) => (
                      <Grid item xs={12} sm={6} key={item.title}>
                        <Box className="glass-card" sx={{ p: 2.25, borderRadius: 4, height: '100%' }}>
                          <Typography variant="body2" sx={{ color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.14em', mb: 1 }}>
                            {item.title}
                          </Typography>
                          <Typography variant="body1" sx={{ color: 'text.primary', lineHeight: 1.7 }}>
                            {item.info}
                          </Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>

                  <Stack direction={{ xs: 'column', sm: 'row' }} gap={1.5}>
                    <Button
                      onClick={() => scrollToSection('contact')}
                      variant="contained"
                      endIcon={<ArrowOutwardRoundedIcon />}
                      sx={{
                        px: 3,
                        py: 1.4,
                          color: '#09111f',
                          background: 'linear-gradient(135deg, #8bd3dd, #f4c37d)',
                      }}
                    >
                      Start a Project Conversation
                    </Button>
                    <Button
                      onClick={() => scrollToSection('resume')}
                      variant="outlined"
                      startIcon={<DownloadRoundedIcon />}
                      sx={{
                        px: 3,
                        py: 1.4,
                          color: 'text.primary',
                          borderColor: 'rgba(151,164,192,0.18)',
                      }}
                    >
                      View Experience Highlights
                    </Button>
                  </Stack>
                </Stack>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default About;
