import { Box, Card, CardActionArea, CardContent, CardMedia, Chip, Stack, Typography } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import './commonCard.css';

const CommonCard = ({ logo, title, description, eyebrow }) => {
  return (
    <Card className="card glass-card" sx={{ background: 'transparent' }}>
      <CardActionArea
        sx={{
          height: '100%',
          p: 3,
          display: 'flex',
          alignItems: 'flex-start',
          flexDirection: 'column',
          gap: 2.2,
          borderRadius: 'inherit',
        }}
      >
        <Box className="card-icon-wrap">
          <CardMedia className="card-icon-media" component="img" image={logo} alt={title} />
        </Box>
        <CardContent sx={{ p: 0, display: 'grid', gap: 1.4, width: '100%' }}>
          {eyebrow ? (
            <Chip
              label={eyebrow}
              size="small"
              sx={{
                justifySelf: 'flex-start',
                color: 'primary.main',
                background: 'rgba(139, 211, 221, 0.08)',
                border: '1px solid rgba(139, 211, 221, 0.12)',
                fontWeight: 700,
              }}
            />
          ) : null}
          <Typography gutterBottom variant="h5" component="div" color="text.primary" sx={{ mb: 0 }}>
            {title}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.8 }}>
            {description}
          </Typography>
          <Stack direction="row" alignItems="center" spacing={1} sx={{ color: 'primary.main', mt: 1 }}>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              Built for modern products
            </Typography>
            <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default CommonCard;
