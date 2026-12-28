import { publishedRecommendations } from "./profile";

/** Interface labels and section headings. */
export type SectionId =
  | "about"
  | "services"
  | "work"
  | "experience"
  | "skills"
  | "recommendations"
  | "contact";

const allSections: { id: SectionId; label: string; heading: string; inNav: boolean }[] = [
  { id: "about", label: "About", heading: "About me", inNav: true },
  { id: "services", label: "Services", heading: "What I can build for you", inNav: false },
  { id: "work", label: "Work", heading: "Featured work", inNav: true },
  { id: "experience", label: "Experience", heading: "Where I've worked", inNav: true },
  { id: "skills", label: "Skills", heading: "Tools I work with", inNav: true },
  {
    id: "recommendations",
    label: "Recommendations",
    heading: "What colleagues say",
    inNav: false,
  },
  { id: "contact", label: "Contact", heading: "Let's build something", inNav: true },
];

/** Sections currently on the page. Numbering follows this order. */
export const sections = allSections.filter(
  (s) => s.id !== "recommendations" || publishedRecommendations.length > 0,
);

export const navSections = sections.filter((s) => s.inNav);

export function getSection(id: SectionId) {
  const index = sections.findIndex((s) => s.id === id);
  return { ...sections[index], number: String(index + 1).padStart(2, "0") };
}

export const ui = {
  skipLink: "Skip to content",
  homeLabel: "Mubashir Yusuf, back to top",
  mainNav: "Main",
  mobileNav: "Mobile",
  hireMe: "Hire me",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  openPalette: "Open command palette",
  newTab: "(opens in a new tab)",
  visit: "Visit",
  stack: "Stack",
  current: "Current",
  careerPath: "How my role grew",
  education: "Education",
  techStack: "Tech stack",
  pauseMarquee: "Pause scrolling",
  playMarquee: "Resume scrolling",
  readOnLinkedIn: "Read the full recommendations on LinkedIn",
  earlierWork: "Earlier work",
  viewProject: "View",
  closeProject: "Close",
  resume: "Download resume",
  email: "Email",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  github: "GitHub",
  location: "Location",
  copyEmail: "Copy email",
  copied: "Email copied",
  copyFailed: "Couldn't copy. Select the address instead.",
  notFound: "This page doesn't exist.",
  notFoundCta: "Go to the home page",
};

export const palette = {
  title: "Command palette",
  placeholder: "Jump to a section or run an action",
  empty: "No matches. Try “work” or “email”.",
  goTo: "Go to",
  openLinkedIn: "Open LinkedIn",
};

export const form = {
  name: "Name",
  email: "Email",
  message: "Message",
  honeypot: "Leave this field empty",
  submit: "Send message",
  sending: "Sending…",
  successTitle: "Message sent",
  successBody: "Thanks for writing. I'll reply to the email address you gave.",
  again: "Send another message",
  failed: "Your message wasn't sent. Check your connection and try again, or email me at",
  errors: {
    name: "Enter your name",
    email: "Enter a valid email address, like name@example.com",
    message: "Write a message",
  },
};
