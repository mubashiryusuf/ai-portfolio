import {
  Avatar,
  Box,
  Button,
  CardMedia,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
} from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import DownloadRoundedIcon from '@mui/icons-material/DownloadRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import VerifiedRoundedIcon from '@mui/icons-material/VerifiedRounded';
import { motion } from 'framer-motion';
import { scroller } from 'react-scroll';
import Profile from '../../assets/images/profile.jpeg';

const badgeData = [
  { label: 'React + Next.js', tone: 'rgba(139, 211, 221, 0.1)' },
  { label: 'Product UI Systems', tone: 'rgba(199, 210, 254, 0.12)' },
  { label: 'Conversion-first UX', tone: 'rgba(244, 195, 125, 0.12)' },
];

const metrics = [
  { value: '30+', label: 'responsive screens shipped' },
  { value: '3+ yrs', label: 'professional delivery' },
  { value: '99%', label: 'attention to polish' },
];

const cardMotion = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
};

const Banner = ({ name, profession, desc }) => {
  const scrollToSection = (target) => {
    scroller.scrollTo(target, {
      duration: 500,
      smooth: true,
      offset: -90,
    });
  };

  return (
    <Container sx={{ pt: { xs: 14, md: 18 }, pb: { xs: 6, md: 10 } }}>
      <Box className="section-panel" sx={{ overflow: 'hidden' }}>
        <Box className="hero-orb" />
        <Box className="hero-orb-alt" />
        <Box className="section-panel-inner" sx={{ p: { xs: 3, md: 5 } }}>
          <Grid container spacing={{ xs: 4, md: 5 }} sx={{ alignItems: 'center' }}>
            <Grid item xs={12} lg={7}>
              <motion.div initial="hidden" animate="visible" variants={cardMotion}>
                <Stack spacing={3}>
                  <Chip
                    icon={<BoltRoundedIcon sx={{ color: '#07111f !important' }} />}
                    label="Available for modern product work"
                    sx={{
                      alignSelf: 'flex-start',
                      pl: 1,
                      color: '#09111f',
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #8bd3dd, #f4c37d)',
                      '& .MuiChip-label': { px: 1.5 },
                    }}
                  />

                  <Box>
                    <Typography variant="body1" sx={{ color: 'text.secondary', mb: 1.2, letterSpacing: '0.08em', textTransform: 'uppercase', fontSize: '0.84rem' }}>
                      Lahore-based full stack developer
                    </Typography>
                    <Typography variant="h1" sx={{ fontSize: { xs: '3.2rem', md: '5.25rem' }, lineHeight: 0.93, mb: 1.5, maxWidth: 720 }}>
                      {name}
                    </Typography>
                    <Typography
                      variant="h5"
                      sx={{
                        maxWidth: 760,
                        color: 'rgba(244, 247, 251, 0.92)',
                        lineHeight: 1.35,
                        fontWeight: 600,
                      }}
                    >
                      {profession}
                    </Typography>
                  </Box>

                  <Typography
                    variant="body1"
                    sx={{ maxWidth: 680, color: 'text.secondary', lineHeight: 1.9, fontSize: '1.02rem' }}
                  >
                    {desc}
                  </Typography>

                  <Stack direction="row" flexWrap="wrap" gap={1.25}>
                    {badgeData.map((item) => (
                      <Chip
                        key={item.label}
                        label={item.label}
                        sx={{
                          background: item.tone,
                          color: 'text.primary',
                          border: '1px solid rgba(148,163,184,0.16)',
                          fontWeight: 700,
                        }}
                      />
                    ))}
                  </Stack>

                  <Stack direction={{ xs: 'column', sm: 'row' }} gap={1.5}>
                    <Button
                      onClick={() => scrollToSection('contact')}
                      variant="contained"
                      endIcon={<ArrowOutwardRoundedIcon />}
                      sx={{
                        px: 3,
                        py: 1.5,
                        color: '#09111f',
                        background: 'linear-gradient(135deg, #8bd3dd, #f4c37d)',
                        boxShadow: '0 18px 35px rgba(139, 211, 221, 0.2)',
                        '&:hover': {
                          background: 'linear-gradient(135deg, #9adce5, #f6cf91)',
                        },
                      }}
                    >
                      Hire Me for Your Next Product
                    </Button>
                    <Button
                      onClick={() => scrollToSection('portfolio')}
                      variant="outlined"
                      startIcon={<DownloadRoundedIcon />}
                      sx={{
                        px: 3,
                        py: 1.5,
                        color: 'text.primary',
                        borderColor: 'rgba(151,164,192,0.18)',
                        background: 'rgba(255,255,255,0.02)',
                      }}
                    >
                      Explore Selected Work
                    </Button>
                  </Stack>

                  <Stack direction={{ xs: 'column', md: 'row' }} gap={1.5} flexWrap="wrap">
                    {metrics.map((item) => (
                      <Box key={item.label} className="metric-pill">
                        <Typography variant="h6" sx={{ color: 'primary.main' }}>
                          {item.value}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          {item.label}
                        </Typography>
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </motion.div>
            </Grid>

            <Grid item xs={12} lg={5}>
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
              >
                <Box sx={{ position: 'relative', maxWidth: 460, mx: 'auto' }}>
                  <Box
                    sx={{
                      position: 'absolute',
                      inset: '12% 10% auto auto',
                      px: 1.4,
                      py: 1,
                      borderRadius: 999,
                      display: 'flex',
                      gap: 1,
                      alignItems: 'center',
                      border: '1px solid rgba(151,164,192,0.16)',
                      background: 'rgba(11,16,32,0.76)',
                      backdropFilter: 'blur(12px)',
                      zIndex: 2,
                    }}
                  >
                    <VerifiedRoundedIcon sx={{ color: 'success.main', fontSize: 18 }} />
                    <Typography variant="body2" sx={{ fontWeight: 700 }}>
                      Production-ready code quality
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      position: 'absolute',
                      inset: 'auto auto 8% -4%',
                      px: 1.6,
                      py: 1.1,
                      borderRadius: 4,
                      border: '1px solid rgba(151,164,192,0.16)',
                      background: 'rgba(11,16,32,0.76)',
                      backdropFilter: 'blur(12px)',
                      zIndex: 2,
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'text.secondary', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                      Focus
                    </Typography>
                    <Typography variant="h6" sx={{ mt: 0.5 }}>
                      Modern UI, speed, trust
                    </Typography>
                  </Box>

                  <Box
                    className="glass-card"
                    sx={{
                      p: { xs: 2, md: 3 },
                      borderRadius: '36px',
                      background: 'linear-gradient(180deg, rgba(22, 31, 54, 0.96), rgba(13, 19, 35, 0.94))',
                    }}
                  >
                    <Box
                      sx={{
                        borderRadius: '28px',
                        overflow: 'hidden',
                        background: 'linear-gradient(145deg, rgba(139,211,221,0.08), rgba(199,210,254,0.08))',
                        p: 1,
                      }}
                    >
                      <CardMedia
                        component="img"
                        image={Profile}
                        alt="Mubashir Yusuf profile"
                        sx={{
                          width: '100%',
                          aspectRatio: '4 / 4.8',
                          objectFit: 'cover',
                          borderRadius: '24px',
                          filter: 'saturate(1.04) contrast(1.04)',
                        }}
                      />
                    </Box>
                    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2.2 }}>
                      <Stack direction="row" spacing={-1}>
                        {[1, 2, 3].map((item) => (
                          <Avatar
                            key={item}
                            sx={{
                              width: 38,
                              height: 38,
                              fontSize: '0.92rem',
                              bgcolor: item === 1 ? 'primary.main' : item === 2 ? 'secondary.main' : '#ffb86b',
                              color: '#07111f',
                              border: '2px solid #0d1628',
                            }}
                          >
                            {item === 1 ? 'R' : item === 2 ? 'N' : 'U'}
                          </Avatar>
                        ))}
                      </Stack>
                      <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                        Trusted with frontend delivery, API integration, and polished UI systems.
                      </Typography>
                    </Stack>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Banner;
