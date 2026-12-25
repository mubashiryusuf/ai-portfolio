import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#8bd3dd',
    },
    secondary: {
      main: '#c7d2fe',
    },
    success: {
      main: '#79c7a7',
    },
    background: {
      default: '#0b1020',
      paper: '#121a2f',
    },
    text: {
      primary: '#f4f7fb',
      secondary: '#9aa6c2',
    },
    basicColors: {
      white: '#f4f7fb',
      black: '#070b16',
      muted: '#9aa6c2',
      border: 'rgba(151, 164, 192, 0.18)',
      card: '#121a2f',
      accent: '#8bd3dd',
      accentAlt: '#c7d2fe',
      accentSoft: 'rgba(139, 211, 221, 0.14)',
    },
  },
  shape: {
    borderRadius: 22,
  },
  typography: {
    fontFamily: ['Plus Jakarta Sans', 'sans-serif'].join(','),
    h1: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.05em',
    },
    h2: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.045em',
    },
    h3: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.04em',
    },
    h4: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 700,
      letterSpacing: '-0.03em',
    },
    h5: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 600,
    },
    h6: {
      fontFamily: ['Sora', 'sans-serif'].join(','),
      fontWeight: 600,
    },
    button: {
      fontWeight: 700,
      textTransform: 'none',
      letterSpacing: '0.02em',
    },
  },
  components: {
    MuiContainer: {
      styleOverrides: {
        root: {
          width: '100%',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          paddingInline: 22,
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
        },
      },
    },
  },
});

export default theme;
