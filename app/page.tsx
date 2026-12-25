import { CommandPalette } from "@/components/layout/CommandPalette";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Recommendations } from "@/components/sections/Recommendations";
import { Services } from "@/components/sections/Services";
import { Skills } from "@/components/sections/Skills";
import { TechMarquee } from "@/components/sections/TechMarquee";
import { Work } from "@/components/sections/Work";
import { MotionEffects } from "@/components/ui/MotionEffects";
import { profile } from "@/data/profile";
import { skillGroups } from "@/data/skills";
import { ui } from "@/data/ui";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: profile.description,
  url: profile.siteUrl,
  worksFor: { "@type": "Organization", name: profile.company },
  address: {
    "@type": "PostalAddress",
    addressLocality: profile.city,
    addressCountry: profile.country,
  },
  knowsAbout: skillGroups.flatMap((g) => g.skills),
  sameAs: [profile.linkedin, profile.instagram, profile.github].filter(Boolean),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#main"
        className="btn btn-primary fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0"
      >
        {ui.skipLink}
      </a>
      <MotionEffects />
      <Navbar />
      <CommandPalette />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <TechMarquee />
        <About />
        <Services />
        <Work />
        <Experience />
        <Skills />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
