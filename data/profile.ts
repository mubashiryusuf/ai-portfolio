export const profile = {
  name: "Mubashir Yusuf",
  initials: "MY",
  role: "Full-Stack, Mobile & AI Agent Developer",
  siteUrl: "https://mubashir-reactjs-portfolio.netlify.app",
  description:
    "Full-stack developer with 5+ years in web development. React, Next.js, Vue, React Native, NestJS and agentic workflows with Claude.",
  company: "Consultancy Outfit",
  city: "Lahore",
  country: "Pakistan",
  location: "Lahore, Pakistan",
  email: "mubisoft381@gmail.com",
  linkedin: "https://www.linkedin.com/in/mubashir-yusuf-827715239/",
  instagram: "https://www.instagram.com/mubashir_paracha1",
  /** TODO: add your GitHub profile URL. Links stay hidden while this is null. */
  github: null as string | null,
  /** TODO: add public/resume.pdf, then set this to "/resume.pdf". Hidden while null. */
  resume: null as string | null,
};

/** The shapes the hero particles can form. Words tagged with one light up in step with it. */
export type HeroShape = "web" | "mobile" | "agents";

const headline: { text: string; shape?: HeroShape }[] = [
  { text: "I" },
  { text: "build" },
  { text: "web,", shape: "web" },
  { text: "mobile", shape: "mobile" },
  { text: "&" },
  { text: "AI", shape: "agents" },
  { text: "agents", shape: "agents" },
];

export const hero = {
  availability: "Open for freelance / remote projects",
  headline,
  subtext: profile.description,
  primaryCta: "View my work",
  secondaryCta: "Contact me",
};

export const about = {
  body: "I'm a full-stack developer with 5+ years in web development, currently at Consultancy Outfit. I build web apps with React, Next.js, Vue and TypeScript, backends with Node.js, NestJS and MongoDB, and mobile apps with React Native. I also work with AI agents and agentic workflows using Claude. I care about clean, scalable code and interfaces that are easy to use.",
  facts: {
    years: "5+ years",
    platforms: "Web + Mobile",
    ai: "AI agents with Claude",
    location: profile.location,
  },
};

export type ServiceIcon = "web" | "backend" | "mobile" | "ai";

export const services: { icon: ServiceIcon; title: string; description: string }[] = [
  {
    icon: "web",
    title: "Web applications",
    description: "React, Next.js, Vue and TypeScript interfaces that are fast and responsive.",
  },
  {
    icon: "backend",
    title: "Backend and APIs",
    description: "Node.js and NestJS services with MongoDB or PostgreSQL.",
  },
  {
    icon: "mobile",
    title: "Mobile apps",
    description: "React Native apps for Android and iOS.",
  },
  {
    icon: "ai",
    title: "AI agents",
    description: "Agentic workflows and AI features built with Claude and LLM APIs.",
  },
];

/**
 * TODO: add a short excerpt for each person once they have agreed to it.
 * Entries without a quote are not shown, and the whole section stays hidden
 * until at least one quote is filled in.
 */
export const recommendations: { name: string; role: string; quote: string }[] = [
  { name: "Umer Shahid", role: "CTO, Consultancy Outfit", quote: "" },
  { name: "Abdullah Sarwar Mustafai", role: "Software Engineer", quote: "" },
  { name: "Maham Zehra", role: "QA Engineer", quote: "" },
  { name: "Alishba Naeem", role: "Talent Acquisition", quote: "" },
];

export const publishedRecommendations = recommendations.filter((r) => r.quote.trim() !== "");
