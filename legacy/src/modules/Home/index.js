import { Box } from '@mui/material';
import { Element } from 'react-scroll';
import Header from '../../components/Header';
import Banner from '../../components/Banner';
import About from '../AboutMe';
import Services from '../Services';
import Skills from '../Skills';
import Resume from '../Resume';
import Footer from '../../components/Footer';
import Portfolio from '../Portfolio';
import Contact from '../Contact';

const navItems = [
  { label: 'Home', target: 'home' },
  { label: 'About', target: 'about' },
  { label: 'Services', target: 'services' },
  { label: 'Skills', target: 'skills' },
  { label: 'Experience', target: 'resume' },
  { label: 'Work', target: 'portfolio' },
  { label: 'Contact', target: 'contact' },
];

const Home = () => {
  return (
    <Box className="app-shell">
      <Header logo="Mubashir Yusuf" navItems={navItems} />
      <Element name="home">
        <Banner
          name="Mubashir Yusuf"
          profession="Full Stack Developer crafting high-converting web products"
          desc="I build premium digital experiences that feel fast, polished, and trustworthy. From frontend interfaces to backend architecture, I turn product ideas into modern React, Next.js, and NestJS solutions that make businesses look serious online."
        />
      </Element>
      <Element name="about">
        <About />
      </Element>
      <Element name="services">
        <Services />
      </Element>
      <Element name="skills">
        <Skills />
      </Element>
      <Element name="resume">
        <Resume />
      </Element>
      <Element name="portfolio">
        <Portfolio />
      </Element>
      <Element name="contact">
        <Contact />
      </Element>
      <Footer />
    </Box>
  );
};

export default Home;
