import { Box, Container, Typography } from '@mui/material';

const Footer = () => {
  return (
    <Container sx={{ pb: 4 }}>
      <Box
        className="glass-card"
        sx={{
          px: { xs: 2.5, md: 4 },
          py: 2.6,
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          justifyContent: 'space-between',
          gap: 1,
          alignItems: { xs: 'flex-start', md: 'center' },
        }}
      >
        <Typography variant="body1" sx={{ fontWeight: 700 }}>
          Mubashir Yusuf
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Copyright {new Date().getFullYear()}. Crafted for modern brands, fast products, and clean presentation.
        </Typography>
      </Box>
    </Container>
  );
};

export default Footer;
