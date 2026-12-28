/** One step of growth inside a single job, listed oldest first. */
export type CareerStage = {
  title: string;
  summary: string;
  skills: string[];
  /** Shown above the title when set, e.g. "2022 - 2023". */
  period?: string;
};

export const experience: {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  points?: string[];
  stages?: CareerStage[];
}[] = [
  {
    role: "Full-Stack Developer",
    company: "Consultancy Outfit",
    period: "Apr 2022 - Present",
    current: true,
    stages: [
      {
        title: "Front-End Developer",
        summary: "Started on the front end, building web interfaces.",
        skills: ["Front end", "Web interfaces"],
      },
      {
        title: "React & Next.js",
        summary: "Moved on to building full web apps.",
        skills: ["React", "Next.js", "Vue", "TypeScript"],
      },
      {
        title: "Full-Stack",
        summary: "Took on the backend and APIs as well.",
        skills: ["Node.js", "NestJS", "MongoDB"],
      },
      {
        title: "AI & Mobile Apps",
        summary: "Added mobile apps, AI agents and agentic workflows.",
        skills: ["React Native", "Claude", "AI agents"],
      },
    ],
  },
  {
    role: "React JS Developer",
    company: "CDOX",
    period: "Apr 2021 - Mar 2022",
    points: ["Responsive React apps", "Reusable components", "Performance optimization"],
  },
  {
    role: "Junior Front End Developer",
    company: "CDOX",
    period: "Jan 2021 - Apr 2021",
    points: ["HTML, CSS, Bootstrap, PHP", "30+ PSD designs converted to responsive templates"],
  },
  {
    role: "Front End Developer Intern",
    company: "System Junctions",
    period: "Jul 2020 - Dec 2020",
    points: ["User-friendly web interfaces", "QA testing", "Front-end performance"],
  },
];

export const education: { title: string; school: string; period: string; note?: string }[] = [
  {
    title: "BS Computer Science",
    school: "Minhaj University Lahore",
    period: "2017 - 2021",
    note: "CGPA 3.4/4",
  },
  { title: "ICS", school: "Islamia College Civil Lines", period: "2015 - 2016" },
  {
    title: "Matriculation",
    school: "LDA Model Boys Higher Secondary School",
    period: "2013 - 2015",
  },
];
