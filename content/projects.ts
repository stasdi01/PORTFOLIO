import type { Project } from "@/lib/types";

// Real projects. Box Optimizer, the hackathon winner, is the first card; Box
// Optimizer, DormSy, and Dr Anamneza each have a case study.
//
// TODO(dimi): drop 80x80 transparent PNGs under /public/icons and point each
// `hero.iconSrc` at one to replace the monogram tiles floating in the hero.
export const projects: Project[] = [
  {
    name: "Box Optimizer",
    slug: "box-optimizer",
    year: "2026",
    award: "Winner · HackNorse 2026",
    tagline:
      "Small online sellers pick shipping box sizes by guesswork, so they pay to ship air. Box Optimizer designs the best set of box sizes from a store's own order history.",
    stack: [
      "Rust",
      "WebAssembly",
      "Next.js",
      "TypeScript",
      "Three.js",
      "Vercel",
    ],
    status: "Completed",
    facts: ["Two-person team", "Built in 24 hours", "Runs in the browser"],
    caseStudyUrl: "/projects/box-optimizer",
    liveUrl: "https://hacknorse.vercel.app",
    repoUrl: "https://github.com/stasdi01/hacknorse",
    screenshot: {
      src: "/screenshots/box-optimizer-home.png",
      alt: "Box Optimizer landing page: \"You're paying to ship air\", with a large box next to a smaller, right-sized one",
      url: "hacknorse.vercel.app",
      width: 2000,
      height: 1093,
    },
    hero: {
      // TODO(dimi): set iconSrc: "/icons/box-optimizer.png" (80x80 transparent PNG).
      monogram: "BO",
      accent: "kraft",
      // Beside the text rather than in a corner, so it needs the lg gutter.
      position: "top-[46%] left-[3%] max-lg:invisible",
      parallaxFactor: -14,
      drift: {
        y: -8,
        yDuration: 5.9,
        yRepeatDelay: 0.5,
        x: 8,
        xDuration: 7.1,
        xRepeatDelay: 0.8,
        delay: 0.4,
      },
    },
  },
  {
    name: "DormSy",
    slug: "dormsy",
    year: "2026",
    tagline:
      "Graduating students throw out usable dorm furniture every May while first-years buy the same things new in August. DormSy is a campus marketplace that connects the two.",
    stack: [
      "Next.js",
      "TypeScript",
      "Express",
      "Supabase",
      "PostgreSQL",
      "Railway",
    ],
    status: "Active",
    // Short, true facts drawn from the résumé and case study. Not metrics.
    facts: ["Solo build", "Realtime in-app chat", "Cross-device auth"],
    featured: true,
    caseStudyUrl: "/projects/dormsy",
    liveUrl: "https://getdormsy.com",
    repoUrl: "https://github.com/stasdi01/dormsy-web",
    screenshot: {
      src: "/screenshots/dormsy-home.png",
      alt: "DormSy landing page: a marketplace just for your campus, live at Luther College",
      url: "getdormsy.com",
      width: 2000,
      height: 1097,
    },
    hero: {
      iconSrc: "/icons/dormsy.png",
      monogram: "DS",
      accent: "emerald",
      position: "top-[14%] left-[7%]",
      tooltipBelow: true,
      parallaxFactor: -18,
      drift: {
        y: -10,
        yDuration: 6.2,
        yRepeatDelay: 0.9,
        x: 9,
        xDuration: 7.4,
        xRepeatDelay: 0.4,
        delay: 0,
      },
    },
  },
  {
    name: "Dr Anamneza",
    slug: "dr-anamneza",
    year: "2026",
    tagline:
      "Private clinics in Serbia don't share records with each other or the public system, so patients carry folders of results to every visit. Dr Anamneza keeps a family's health records in one place and turns them into a one-page brief for any doctor.",
    stack: [
      "React Native",
      "Expo",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "TanStack Query",
    ],
    status: "In development",
    facts: ["Solo build", "iOS-first", "Row-Level Security"],
    caseStudyUrl: "/projects/dr-anamneza",
    repoUrl: "https://github.com/stasdi01/dr-anamneza",
    phoneScreens: [
      {
        src: "/screenshots/dr-anamneza-home.png",
        alt: "Dr Anamneza home screen: quick actions to add a document or prepare for a visit, current medications, and recently added documents",
        width: 1206,
        height: 2622,
      },
      {
        src: "/screenshots/dr-anamneza-vault.png",
        alt: "Dr Anamneza document vault with search and category filters",
        width: 1206,
        height: 2622,
      },
      {
        src: "/screenshots/dr-anamneza-document.png",
        alt: "Dr Anamneza document detail: the stored PDF, its date, doctor, and clinic",
        width: 1206,
        height: 2622,
      },
    ],
    hero: {
      iconSrc: "/icons/dr-anamneza.png",
      monogram: "DA",
      accent: "teal",
      position: "bottom-[22%] left-[9%]",
      parallaxFactor: 16,
      drift: {
        y: -8,
        yDuration: 6.7,
        yRepeatDelay: 0.3,
        x: 10,
        xDuration: 7.9,
        xRepeatDelay: 0.7,
        delay: 1.2,
      },
    },
  },
  {
    name: "TipLiga",
    slug: "tipliga",
    year: "2026",
    tagline:
      "A private prediction league I built and ran for my friends during the 2026 World Cup group stage: players pick match outcomes, earn points as results come in, and compete on a live leaderboard.",
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Supabase",
      "Vercel",
    ],
    status: "Completed",
    facts: ["Built end to end", "Invite-only", "16 players"],
    liveUrl: "https://tipliga-hazel.vercel.app/login",
    repoUrl: "https://github.com/stasdi01/TipLiga",
    screenshot: {
      src: "/screenshots/tipliga-leaderboard.png",
      alt: "TipLiga admin leaderboard from the 2026 World Cup: 16 players ranked by prediction points, referral points, and the 2-point tiebreaker",
      url: "tipliga-hazel.vercel.app",
      width: 2922,
      height: 1594,
    },
    hero: {
      // TODO(dimi): set iconSrc: "/icons/tipliga.png" (80x80 transparent PNG).
      monogram: "TL",
      accent: "amber",
      position: "top-[17%] right-[8%]",
      tooltipBelow: true,
      parallaxFactor: 14,
      drift: {
        y: -7,
        yDuration: 5.1,
        yRepeatDelay: 0,
        x: -12,
        xDuration: 8.3,
        xRepeatDelay: 1.2,
        delay: 0.8,
      },
    },
  },
  {
    name: "Impostor League",
    slug: "impostor-league",
    year: "2026",
    tagline:
      "A party game born from a night of playing Spy with friends: we're all sports fans, so I remade it around sports players and clubs instead of everyday places, with two AI-driven modes that generate the words through an OpenAI-backed Supabase Edge Function.",
    stack: ["React Native", "Expo", "TypeScript", "Supabase", "OpenAI"],
    status: "Completed",
    repoUrl: "https://github.com/stasdi01/ImpostorLeague",
  },
  {
    name: "Clinic Management Web App",
    slug: "clinic-management",
    year: "2025",
    tagline:
      "A full-stack platform for a small medical practice: role-based staff access, patient records, scheduling, and automated reporting.",
    stack: ["React", "Node.js", "Express", "PostgreSQL"],
    status: "Completed",
    // TODO(dimi): add a live/demo URL and repo URL if you want to link them.
    hero: {
      // TODO(dimi): set iconSrc: "/icons/clinic-management.png".
      monogram: "CM",
      accent: "blue",
      position: "bottom-[20%] right-[10%]",
      parallaxFactor: -11,
      drift: {
        y: -9,
        yDuration: 7.7,
        yRepeatDelay: 0.6,
        x: 7,
        xDuration: 6.5,
        xRepeatDelay: 0.9,
        delay: 1.6,
      },
    },
  },
];

const homeSlugs = ["box-optimizer", "dormsy", "dr-anamneza"];

/** The three cards shown on the home page, in the order they appear above. */
export const featuredProjects = projects.filter((project) =>
  homeSlugs.includes(project.slug),
);
