import * as React from 'react';
import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  Toolbar,
  Typography,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import { scroller } from 'react-scroll';
import useHeader from './useHeader';

const navButtonSx = {
  color: 'text.primary',
  px: 1.25,
  py: 0.95,
  borderRadius: 999,
  fontWeight: 700,
  fontSize: '0.92rem',
  minWidth: 'auto',
  '&:hover': {
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
};

export default function Header(props) {
  const { window, logo, navItems } = props;
  const { drawerWidth, handleDrawerToggle, mobileOpen, container } = useHeader(window);

  const scrollToSection = (target) => {
    scroller.scrollTo(target, {
      duration: 500,
      smooth: true,
      offset: -90,
    });
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        height: '100%',
        px: 2,
        py: 3,
        background: 'linear-gradient(180deg, rgba(10, 18, 34, 0.98), rgba(5, 10, 20, 0.98))',
      }}
    >
      <Typography variant="h6" sx={{ mb: 2.5 }}>
        {logo}
      </Typography>
      <Divider sx={{ borderColor: 'rgba(148,163,184,0.16)' }} />
      <List sx={{ mt: 2, display: 'grid', gap: 0.75 }}>
        {navItems.map((item) => (
          <ListItem key={item.target} disablePadding>
            <ListItemButton sx={{ borderRadius: 3 }} onClick={() => scrollToSection(item.target)}>
              <Typography sx={{ fontWeight: 700 }}>{item.label}</Typography>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <AppBar
        component="nav"
        elevation={0}
        sx={{
          background: 'rgba(11, 16, 32, 0.72)',
          backdropFilter: 'blur(18px)',
          borderBottom: '1px solid rgba(151, 164, 192, 0.1)',
          boxShadow: 'none',
        }}
      >
        <Toolbar disableGutters>
          <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', py: 1.35 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                onClick={handleDrawerToggle}
                sx={{ display: { sm: 'none' }, border: '1px solid rgba(151,164,192,0.16)' }}
              >
                <MenuRoundedIcon />
              </IconButton>
              <Box>
                <Typography variant="h6" component="div" sx={{ lineHeight: 1, fontSize: { xs: '1rem', sm: '1.1rem' } }}>
                  {logo}
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  Frontend Engineer
                </Typography>
              </Box>
            </Box>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 0.5 }}>
              {navItems.map((item) => (
                <Button key={item.target} sx={navButtonSx} onClick={() => scrollToSection(item.target)}>
                  {item.label}
                </Button>
              ))}
            </Box>

            <Button
              onClick={() => scrollToSection('contact')}
              variant="contained"
              endIcon={<ArrowOutwardRoundedIcon />}
              sx={{
                display: { xs: 'none', sm: 'inline-flex' },
                px: 2.25,
                py: 1.1,
                color: '#09111f',
                background: 'linear-gradient(135deg, #8bd3dd, #f4c37d)',
                boxShadow: '0 16px 30px rgba(139, 211, 221, 0.18)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #9adce5, #f6cf91)',
                },
              }}
            >
              Let's Talk
            </Button>
          </Container>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              backgroundImage: 'none',
            },
          }}
        >
          {drawer}
        </Drawer>
      </nav>
    </Box>
  );
}
