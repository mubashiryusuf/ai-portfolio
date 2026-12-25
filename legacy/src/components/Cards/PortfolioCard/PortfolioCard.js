import { Box, Card, CardActionArea, CardMedia, Chip, Stack, Typography } from '@mui/material';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';

const PortfolioCard = ({ logo, title, category, summary }) => {
  return (
    <Card className="glass-card" sx={{ background: 'transparent', borderRadius: 5 }}>
      <CardActionArea sx={{ p: 1.5, height: '100%', borderRadius: 'inherit' }}>
        <Box sx={{ position: 'relative', overflow: 'hidden', borderRadius: 4 }}>
          <CardMedia
            component="img"
            image={logo}
            alt={title}
            sx={{
              height: 270,
              width: '100%',
              objectFit: 'cover',
              transition: 'transform 0.45s ease',
              '.MuiCardActionArea-root:hover &': {
                transform: 'scale(1.04)',
              },
            }}
          />
        </Box>
        <Stack spacing={1.3} sx={{ p: 1.5 }}>
          <Chip
            label={category}
            size="small"
            sx={{
              alignSelf: 'flex-start',
              color: 'primary.main',
              background: 'rgba(139, 211, 221, 0.08)',
              border: '1px solid rgba(139, 211, 221, 0.12)',
            }}
          />
          <Typography variant="h6">{title}</Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.75 }}>
            {summary}
          </Typography>
          <Stack direction="row" spacing={1} alignItems="center" sx={{ color: 'primary.main' }}>
            <Typography variant="body2" sx={{ fontWeight: 800 }}>
              View showcase
            </Typography>
            <ArrowOutwardRoundedIcon sx={{ fontSize: 18 }} />
          </Stack>
        </Stack>
      </CardActionArea>
    </Card>
  );
};

export default PortfolioCard;
