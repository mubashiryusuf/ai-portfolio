import { Box, Container, Grid, Stack, Typography } from '@mui/material';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import { motion } from 'framer-motion';
import { expArray, resumeArray } from './resume.data';

const itemMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.55 },
};

const TimelineBlock = ({ icon, title, items, type }) => (
  <Box className="glass-card" sx={{ p: { xs: 2.4, md: 3 }, borderRadius: 5, height: '100%' }}>
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2.5 }}>
      <Box
        sx={{
          width: 52,
          height: 52,
          display: 'grid',
          placeItems: 'center',
          borderRadius: 3,
          background: 'linear-gradient(145deg, rgba(110, 231, 249, 0.16), rgba(124, 147, 255, 0.12))',
          border: '1px solid rgba(148,163,184,0.16)',
        }}
      >
        {icon}
      </Box>
      <Typography variant="h4">{title}</Typography>
    </Stack>

    <Stack spacing={2}>
      {items.map((item, index) => (
        <motion.div key={`${title}-${index}`} {...itemMotion} transition={{ duration: 0.55, delay: index * 0.08 }}>
          <Box
            sx={{
              position: 'relative',
              pl: 3,
              pb: index === items.length - 1 ? 0 : 2.5,
              '&::before': {
                content: '""',
                position: 'absolute',
                left: 8,
                top: 8,
                bottom: index === items.length - 1 ? 'auto' : -10,
                width: 1,
                height: index === items.length - 1 ? 1 : 'calc(100% + 18px)',
                background: 'rgba(148,163,184,0.22)',
              },
              '&::after': {
                content: '""',
                position: 'absolute',
                left: 3,
                top: 7,
                width: 12,
                height: 12,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #6ee7f9, #ffb86b)',
                boxShadow: '0 0 0 6px rgba(110,231,249,0.08)',
              },
            }}
          >
            <Typography variant="body2" sx={{ color: 'primary.main', textTransform: 'uppercase', letterSpacing: '0.14em', mb: 0.8 }}>
              {item.year}
            </Typography>
            <Typography variant="h6" sx={{ mb: 0.8 }}>
              {type === 'education' ? item.title : item.designation}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(245,247,255,0.82)', mb: 1.1 }}>
              {type === 'education' ? `${item.org} · ${item.location}` : item.company}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.8 }}>
              {type === 'education' ? item.summary : item.exp}
            </Typography>
          </Box>
        </motion.div>
      ))}
    </Stack>
  </Box>
);

const Resume = () => {
  return (
    <Container className="section-shell">
      <Box className="section-panel">
        <Box className="section-panel-inner">
          <Box className="section-heading">
            <span className="section-chip">Experience</span>
            <Typography variant="h2">A growth journey shaped by real delivery, not just titles.</Typography>
            <Typography>
              The value I bring comes from hands-on implementation: building interfaces, solving UI challenges, and delivering work that feels professional in front of actual users.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            <Grid item xs={12} lg={6}>
              <TimelineBlock
                icon={<SchoolRoundedIcon sx={{ color: 'primary.main' }} />}
                title="Education"
                items={resumeArray}
                type="education"
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <TimelineBlock
                icon={<WorkRoundedIcon sx={{ color: 'primary.main' }} />}
                title="Professional Experience"
                items={expArray}
                type="experience"
              />
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Container>
  );
};

export default Resume;
