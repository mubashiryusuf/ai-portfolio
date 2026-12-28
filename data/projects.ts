export type Project = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  url: string;
  /** 1440x900 image plus a 720px-wide version, both in public/projects/. */
  screenshot?: { src: string; srcSmall: string; alt: string };
};

/** To add a project, append an entry here. Without a screenshot, a plain panel is shown. */
export const projects: Project[] = [
  {
    slug: "compliance-sheet",
    name: "Compliance Sheet",
    tagline: "Compliance management platform",
    description:
      "A platform with several products, including E Inspect, Well Being, L&D and Assurance Pack, available on the web, Google Play and the App Store. I work on its web and mobile apps.",
    stack: ["React", "React Native", "NestJS", "MongoDB"],
    url: "https://compliancesheet.co.uk",
    screenshot: {
      src: "/projects/compliance-sheet.webp",
      srcSmall: "/projects/compliance-sheet-720.webp",
      alt: "Compliance Sheet home page with the headline “Compliance in real time” beside cards showing audit and risk status",
    },
  },
  {
    slug: "loophole-larry",
    name: "Loophole Larry",
    tagline: "AI legal document assistant",
    description:
      "An AI assistant for the UK market that explains uploaded legal documents in plain language, highlights key issues and prepares a brief with references to UK law. I build features across its frontend and backend.",
    stack: ["Next.js", "React", "Node.js", "NestJS", "PostgreSQL", "LLM APIs"],
    url: "https://loopholelarry.co.uk",
    screenshot: {
      src: "/projects/loophole-larry.webp",
      srcSmall: "/projects/loophole-larry-720.webp",
      alt: "Loophole Larry home page with the headline “Understand the law. Know your next step.”",
    },
  },
  {
    slug: "laser-cuts",
    name: "Laser Cuts",
    tagline: "My own e-commerce store",
    description:
      "My live online shop for custom acrylic gifts, neon signs and laser cutting in Pakistan. Customers can browse by category, search, save favourites, personalise a product and order online or on WhatsApp.",
    stack: ["Next.js", "React"],
    url: "https://lasercutsco.com",
    screenshot: {
      src: "/projects/lasercuts.webp",
      srcSmall: "/projects/lasercuts-720.webp",
      alt: "Laser Cuts home page in black and gold with a banner for name-engraved acrylic cash envelopes",
    },
  },
  {
    slug: "the-shack",
    name: "The Shack",
    tagline: "Restaurant ordering website",
    description:
      "An online ordering site for a burger and pizza restaurant in Park View City, Lahore. Customers can browse the menu and deals, order without an account, choose a pickup time, look up their order and pay at the counter.",
    stack: ["Next.js", "React"],
    url: "https://the-shack-store.netlify.app",
    screenshot: {
      src: "/projects/the-shack.webp",
      srcSmall: "/projects/the-shack-720.webp",
      alt: "The Shack home page with a double smash burger on a purple and orange background and the headline “Smashed to order”",
    },
  },
];

export type EarlierProject = {
  slug: string;
  name: string;
  kind: string;
  description: string;
  image: { src: string; width: number; height: number; alt: string };
};

/** Work from the previous portfolio, described from what each screenshot shows. */
export const earlierProjects: EarlierProject[] = [
  {
    slug: "nft-staking-dashboard",
    name: "NFT staking dashboard",
    kind: "Dashboard",
    description: "NFT level selection with earnings, referrals and staked token stats.",
    image: {
      src: "/projects/nft-staking-dashboard.webp",
      width: 1309,
      height: 682,
      alt: "Dark dashboard with NFT level cards and a side panel of earnings and staking figures",
    },
  },
  {
    slug: "alamaat",
    name: "Alamaat",
    kind: "Website",
    description: "Islamic content website with reading, video, quotes, prayer times and a shop.",
    image: {
      src: "/projects/alamaat.webp",
      width: 1309,
      height: 669,
      alt: "Alamaat home page in navy and gold with a banner introducing Prof. Ahmad Rafique Akhtar",
    },
  },
  {
    slug: "x-factor",
    name: "X-Factor",
    kind: "Sales page",
    description: "Upgrade page for a monthly presentation template pack.",
    image: {
      src: "/projects/x-factor-page.webp",
      width: 642,
      height: 451,
      alt: "Sales page with a large purple number six and neon cards listing reasons to upgrade",
    },
  },
  {
    slug: "team-account",
    name: "Prezentar Team Account",
    kind: "Sales page",
    description: "Offer page for shared team logins, with a video and one-time pricing.",
    image: {
      src: "/projects/team-account-page.webp",
      width: 645,
      height: 616,
      alt: "Sales page titled One big Team Account for multiple logins, with a video and price banner",
    },
  },
  {
    slug: "halo-3d",
    name: "Presenter HALO 3D",
    kind: "Sales page",
    description: "Upgrade page with a satisfaction guarantee and an FAQ accordion.",
    image: {
      src: "/projects/halo-3d-page.webp",
      width: 485,
      height: 444,
      alt: "Sales page with a 30 day satisfaction guarantee panel and a list of questions",
    },
  },
  {
    slug: "expansion-pack",
    name: "Prezentar Expansion Pack",
    kind: "Sales page",
    description: "Feature page for adding up to 25 team members to one account.",
    image: {
      src: "/projects/expansion-pack-page.webp",
      width: 640,
      height: 631,
      alt: "Sales page titled What's included in this Expansion Pack, with laptops and team portraits",
    },
  },
];
