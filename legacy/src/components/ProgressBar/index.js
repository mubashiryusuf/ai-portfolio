import { Box, LinearProgress, Stack, Typography } from '@mui/material';

const ProgressBar = ({ title, value, gradientStart, gradientEnd, detail }) => {
  return (
    <Box className="glass-card" sx={{ p: 2.4, borderRadius: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.4 }}>
        <Box>
          <Typography variant="body1" sx={{ color: 'text.primary', fontWeight: 700 }}>
            {title}
          </Typography>
          {detail ? (
            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.4 }}>
              {detail}
            </Typography>
          ) : null}
        </Box>
        <Typography variant="body2" sx={{ color: 'primary.main', fontWeight: 800 }}>
          {value}%
        </Typography>
      </Stack>
      <LinearProgress
        variant="determinate"
        value={value}
        sx={{
          height: 10,
          borderRadius: 999,
          backgroundColor: 'rgba(255,255,255,0.06)',
          '& .MuiLinearProgress-bar': {
            borderRadius: 999,
            background: `linear-gradient(90deg, ${gradientStart}, ${gradientEnd})`,
          },
        }}
      />
    </Box>
  );
};

export default ProgressBar;
