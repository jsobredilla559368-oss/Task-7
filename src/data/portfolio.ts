export type InquiryTopic =
  | 'Freelance website build'
  | 'Full-time developer role'
  | 'Full-stack web application'
  | 'UI redesign or consultation';

export interface CapabilityItem {
  title: string;
  detail: string;
}

export interface CapabilityTrack {
  id: 'frontend' | 'fullstack';
  label: string;
  headline: string;
  summary: string;
  previewImage: string;
  previewAlt: string;
  previewCaption: string;
  ctaLabel: string;
  inquiryTopic: InquiryTopic;
  items: CapabilityItem[];
  stackTags: string[];
}

export interface ProcessScene {
  index: string;
  stageLabel: string;
  headline: string;
  subline: string;
  scrollTarget: number;
}

export interface EngineeringHotspot {
  id: string;
  label: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export interface EngineeringStandard {
  code: string;
  title: string;
  summary: string;
  nodeIndex: number;
}

export interface ComparisonProject {
  id: 'ridgeline' | 'brightline' | 'keelstone';
  shortLabel: string;
  title: string;
  domain: string;
  summary: string;
  image: string;
  width: number;
  height: number;
  liveUrl: string;
  wireframeNotes: [string, string, string];
}

export interface PortfolioProject {
  id: string;
  index: string;
  title: string;
  category: 'featured' | 'fullstack';
  domain: string;
  description: string;
  image: string;
  width: number;
  height: number;
  liveUrl: string;
  tags: string[];
}

export interface ClientWebsite {
  id: string;
  index: string;
  client: string;
  type: string;
  description: string;
  liveUrl: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  description: string;
  image: string;
  width: number;
  height: number;
  verifyUrl: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const PROFILE = {
  name: 'Isaac Sobredilla',
  role: 'Developer & Builder',
  location: 'Davao City, Philippines',
  coordinates: '7.1907° N · 125.4553° E',
  timezone: 'UTC+8 (Philippine Standard Time)',
  education: 'BS Information Technology, University of Mindanao',
  email: 'j.sobredilla.559368@umindanao.edu.ph',
  resumeUrl: 'https://drive.google.com/file/d/1qm-rEi_kDgDtPZ1aT1vqMeZW9qS7yic5/view?usp=sharing',
  githubUrl: 'https://github.com/jsobredilla559368-oss',
  linkedinUrl: 'https://www.linkedin.com/in/isaac-sobredilla-b3118839b/',
  facebookUrl: 'https://www.facebook.com/johnisaac.sobredilla.7',
} as const;

export const NAV_LINKS = [
  { href: '#capabilities', label: 'Capabilities' },
  { href: '#process', label: 'Process' },
  { href: '#work', label: 'Work' },
  { href: '#credentials', label: 'Credentials' },
  { href: '#faq', label: 'FAQ' },
] as const;

export const ASSURANCES = [
  {
    title: 'BS Information Technology',
    sub: 'University of Mindanao',
  },
  {
    title: '2 Certiport credentials',
    sub: 'Databases & HTML/CSS verified',
  },
  {
    title: '10 live web builds',
    sub: '7 projects & 3 client sites',
  },
  {
    title: 'Davao City, Philippines',
    sub: 'Freelance & full-time ready',
  },
] as const;

export const CAPABILITY_TRACKS: CapabilityTrack[] = [
  {
    id: 'frontend',
    label: 'Frontend & UI',
    headline: 'Responsive interfaces from wireframe to deploy',
    summary:
      'High-contrast marketing pages, design systems, and interactive React frontends built with semantic HTML, accessible keyboard navigation, and disciplined spacing.',
    previewImage: '/assets/ridgeline.png',
    previewAlt: 'RidgeLine Roofing & Air responsive landing page build',
    previewCaption: 'Featured web build: RidgeLine Roofing & Air',
    ctaLabel: 'Request a website build',
    inquiryTopic: 'Freelance website build',
    items: [
      {
        title: 'Landing pages & business websites',
        detail:
          'Conversion-focused layouts built in Figma Sites or React + TypeScript, structured so visitors understand your offer and take action within seconds.',
      },
      {
        title: 'Design systems & interactive components',
        detail:
          'Reusable token architectures, tabbed switchers, accessible modals, comparison sliders, and scroll-driven interactions that work cleanly on phone and desktop.',
      },
      {
        title: 'Performance & WCAG accessibility',
        detail:
          'Proper image sizing, keyboard-operable controls, verified color contrast, and reduced-motion fallbacks checked in Chrome DevTools before shipping.',
      },
    ],
    stackTags: ['React', 'TypeScript', 'Tailwind CSS', 'HTML', 'CSS', 'JavaScript', 'Figma'],
  },
  {
    id: 'fullstack',
    label: 'Full-Stack & AI',
    headline: 'End-to-end web apps backed by real data',
    summary:
      'Database-backed management systems, typed API integrations, and production deployments built with Laravel, PostgreSQL, React, and modern AI coding workflows.',
    previewImage: '/assets/ricems.png',
    previewAlt: 'Rice Business Management System full-stack web application',
    previewCaption: 'Full-stack build: Rice Business Management System',
    ctaLabel: 'Discuss a full-stack role or app',
    inquiryTopic: 'Full-stack web application',
    items: [
      {
        title: 'Laravel & PostgreSQL backends',
        detail:
          'Relational schema design, inventory and order workflows, payment tracking, and role-aware admin dashboards built for real daily operations.',
      },
      {
        title: 'Typed React & API integration',
        detail:
          'Clean TypeScript state management, form validation, external LLM and REST integrations, and responsive UI states for loading, empty, and error paths.',
      },
      {
        title: 'Git workflow & Vercel deployment',
        detail:
          'Structured Git history, repeatable production builds on Vercel or Render, and AI-assisted delivery using Antigravity, Claude, Gemini, and GitHub Copilot.',
      },
    ],
    stackTags: ['Laravel', 'PostgreSQL', 'React', 'TypeScript', 'Git & GitHub', 'Vercel', 'Bootstrap'],
  },
];

export const STACK_GROUPS = [
  {
    label: 'Frontend',
    items: ['HTML', 'CSS', 'JavaScript', 'React', 'TypeScript', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    label: 'Backend & Data',
    items: ['Laravel', 'PostgreSQL'],
  },
  {
    label: 'Tools & AI Workflow',
    items: ['Git', 'GitHub', 'Vercel', 'Figma', 'VS Code', 'Antigravity', 'Claude', 'Gemini', 'GitHub Copilot'],
  },
] as const;

export const PROCESS_SCENES: ProcessScene[] = [
  {
    index: '01 / 04',
    stageLabel: 'Discovery',
    headline: 'Starting from a rough idea?',
    subline:
      'Every project begins with who visits, what they need to verify, and the exact action the page must make easy.',
    scrollTarget: 0.08,
  },
  {
    index: '02 / 04',
    stageLabel: 'Design & Structure',
    headline: 'Designed to hold attention.',
    subline:
      'Measured typography, deliberate visual hierarchy, and mobile layouts engineered first rather than squeezed in at the end.',
    scrollTarget: 0.34,
  },
  {
    index: '03 / 04',
    stageLabel: 'Engineering',
    headline: 'Built clean end to end.',
    subline:
      'Typed React components, Laravel and PostgreSQL data models, and accessible controls verified across real viewports.',
    scrollTarget: 0.6,
  },
  {
    index: '04 / 04',
    stageLabel: 'Ship & Support',
    headline: 'From brief to live deploy.',
    subline:
      'Clear milestones, preview links during build, and a clean handoff on Vercel or your preferred host.',
    scrollTarget: 0.94,
  },
];

export const ENGINEERING_HOTSPOTS: EngineeringHotspot[] = [
  {
    id: 'frontend',
    label: 'Frontend UI',
    detail: 'React 19, TypeScript & Tailwind tokens',
    xPercent: 56,
    yPercent: 27,
  },
  {
    id: 'design',
    label: 'Design Systems',
    detail: 'Figma wireframes to exact CSS specs',
    xPercent: 78,
    yPercent: 34,
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    detail: 'Laravel workflows + PostgreSQL schemas',
    xPercent: 60,
    yPercent: 58,
  },
  {
    id: 'deploy',
    label: 'Production Ship',
    detail: 'Vercel previews, QA & keyboard checks',
    xPercent: 80,
    yPercent: 64,
  },
];

export const DELIVERY_STEPS = [
  {
    number: '01',
    title: 'Scope the brief',
    detail: 'Confirm goals, real content, target pages, and a realistic delivery timeline before writing code.',
  },
  {
    number: '02',
    title: 'Design & build',
    detail: 'Translate wireframes into typed React or Figma Sites builds with working interactive sections.',
  },
  {
    number: '03',
    title: 'Verify & ship',
    detail: 'Test desktop, mobile, keyboard navigation, and contrast, then deploy live to Vercel with clean source.',
  },
] as const;

export const ENGINEERING_STANDARDS: EngineeringStandard[] = [
  {
    code: '01',
    title: 'Typed React & TypeScript architecture',
    summary: 'Strict TypeScript models keep data, props, and interactive states predictable.',
    nodeIndex: 0,
  },
  {
    code: '02',
    title: 'Mobile-first responsive geometry',
    summary: 'Layouts checked at 390px, 768px, 1024px, and 1440px with zero horizontal overflow.',
    nodeIndex: 1,
  },
  {
    code: '03',
    title: 'Keyboard & contrast accessibility',
    summary: 'Native buttons, visible focus rings, WCAG AA contrast, and reduced-motion support.',
    nodeIndex: 2,
  },
  {
    code: '04',
    title: 'Full-stack Laravel & PostgreSQL fluency',
    summary: 'Relational schemas, CRUD workflows, and REST integrations when a project needs backend logic.',
    nodeIndex: 3,
  },
  {
    code: '05',
    title: 'Fast Vercel & Git delivery',
    summary: 'Clean commits, preview deployments, and straightforward handoff documentation.',
    nodeIndex: 4,
  },
];

export const COMPARISON_PROJECTS: ComparisonProject[] = [
  {
    id: 'ridgeline',
    shortLabel: 'RidgeLine',
    title: 'RidgeLine: Roofing & Air',
    domain: 'Home Services Web Design',
    summary:
      'Urgent homeowner triage cards, diagonal editorial hero framing, sticky storm guide, before-and-after slider, and an SMS-preview inspection form.',
    image: '/assets/ridgeline.png',
    width: 1425,
    height: 900,
    liveUrl: 'https://loud-open-07936453.figma.site/',
    wireframeNotes: ['Diagonal Split Hero', '2-Card Problem Triage', '4-Col Trust Bar'],
  },
  {
    id: 'brightline',
    shortLabel: 'Brightline',
    title: 'Brightline Electric Co.',
    domain: 'Residential Electrical Website',
    summary:
      'Architectural residential electrical site united by a continuous circuit-trace line, interactive project planner, panel checklist, and 3-step estimate flow.',
    image: '/assets/brightline.png',
    width: 1425,
    height: 780,
    liveUrl: 'https://kindle-shove-77869089.figma.site/',
    wireframeNotes: ['Alabaster Split Hero', '3-Slide Panel Carousel', 'Continuous Circuit Line'],
  },
  {
    id: 'keelstone',
    shortLabel: 'Keelstone IT',
    title: 'Keelstone IT: Managed Services',
    domain: 'B2B Managed IT Website',
    summary:
      'Calm B2B IT website for 10 to 75 person teams pairing a live-style office status card with issue triage, ticket timeline storytelling, and 30-day onboarding.',
    image: '/assets/keelstone.png',
    width: 1425,
    height: 760,
    liveUrl: 'https://gadget-suds-48137443.figma.site/',
    wireframeNotes: ['B2B Hero & CTA', 'Floating Status Card', '5-Topic Issue Triage'],
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'ridgeline',
    index: '01',
    title: 'RidgeLine: Roofing & Air',
    category: 'featured',
    domain: 'Home Services Website',
    description:
      'Conversion-focused residential roofing and HVAC website featuring urgent homeowner triage, a sticky storm and heat guide, interactive before-and-after comparisons, and a monthly financing estimator.',
    image: '/assets/ridgeline.png',
    width: 1425,
    height: 900,
    liveUrl: 'https://loud-open-07936453.figma.site/',
    tags: ['Figma Sites', 'UI/UX Design', 'Responsive', 'Interactive'],
  },
  {
    id: 'brightline',
    index: '02',
    title: 'Brightline Electric Co.',
    category: 'featured',
    domain: 'Residential Electrical Site',
    description:
      'Architectural electrical contracting website anchored by a continuous circuit-line visual motif, guiding homeowners through a project planner, panel safety checklist, estimate process, and pricing factors.',
    image: '/assets/brightline.png',
    width: 1425,
    height: 780,
    liveUrl: 'https://kindle-shove-77869089.figma.site/',
    tags: ['Figma Sites', 'UI/UX Design', 'Interactive', 'Landing Page'],
  },
  {
    id: 'keelstone',
    index: '03',
    title: 'Keelstone IT: Managed Services',
    category: 'featured',
    domain: 'B2B Service Website',
    description:
      'Jargon-free B2B managed IT website for small businesses combining a live-style office status widget, interactive issue triage, ticket-flow storytelling, a 30-day onboarding roadmap, and check booking.',
    image: '/assets/keelstone.png',
    width: 1425,
    height: 760,
    liveUrl: 'https://gadget-suds-48137443.figma.site/',
    tags: ['Figma Sites', 'UI/UX Design', 'B2B Web', 'Responsive'],
  },
  {
    id: 'susdevpro',
    index: '04',
    title: 'SusDevPro Environmental Engineering',
    category: 'fullstack',
    domain: 'React Corporate Site',
    description:
      'Corporate website for an environmental consulting and engineering firm helping organizations meet compliance goals in Davao City and beyond.',
    image: '/assets/susdevpro.png',
    width: 1675,
    height: 4096,
    liveUrl: 'https://susdevproprototype1-gamma.vercel.app/',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
  },
  {
    id: 'rice-bms',
    index: '05',
    title: 'Rice Business Management System',
    category: 'fullstack',
    domain: 'Laravel Full-Stack App',
    description:
      'Full-stack inventory and order management platform for rice businesses covering product stock tracking, payment processing, and administrative dashboards.',
    image: '/assets/ricems.png',
    width: 1919,
    height: 916,
    liveUrl: 'https://sobredilla-labexam2-1.onrender.com/',
    tags: ['Laravel', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: 'kronvex',
    index: '06',
    title: 'KRONVEX: Home Gym OS',
    category: 'fullstack',
    domain: 'React Product App',
    description:
      'Home fitness web application featuring structured workout plans, session analytics, guided coaching flows, and macro nutrition tracking.',
    image: '/assets/kronvex.png',
    width: 1920,
    height: 2728,
    liveUrl: 'https://kronvex.netlify.app/',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 'resumescan',
    index: '07',
    title: 'ResumeScan: ATS Checker',
    category: 'fullstack',
    domain: 'React + LLM Tool',
    description:
      'Resume evaluation web tool that compares resumes against job descriptions, surfaces missing keywords, and suggests concrete edits using Llama 3.3 70B.',
    image: '/assets/resumescan.png',
    width: 1920,
    height: 2108,
    liveUrl: 'https://superb-cheesecake-06dbde.netlify.app/',
    tags: ['React', 'Tailwind CSS', 'Llama 3.3 70B'],
  },
];

export const CLIENT_WEBSITES: ClientWebsite[] = [
  {
    id: 'jenny-morales',
    index: '01 / Client',
    client: 'Jenny Morales',
    type: 'Personal Portfolio & Blog',
    description:
      'Personal portfolio and blog website built for Jenny Morales to showcase her writing, projects, and personal brand in a clean responsive layout.',
    liveUrl: 'https://jennymorales.lovestoblog.com/',
  },
  {
    id: 'dahuno-g',
    index: '02 / Client',
    client: 'Dahuno G',
    type: 'Professional Portfolio',
    description:
      'Focused portfolio website built for Dahuno G highlighting technical skills, selected projects, and career credentials.',
    liveUrl: 'https://dahunogportfolio.page.gd/',
  },
  {
    id: 'banog-i',
    index: '03 / Client',
    client: 'Banog I Blogger',
    type: 'Blog Portfolio',
    description:
      'Editorial blog-style portfolio built for Banog I combining long-form posts with clean project presentation across desktop and mobile.',
    liveUrl: 'https://banogiblogger.infinityfree.me/',
  },
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'databases',
    title: 'IT Specialist: Databases',
    issuer: 'Certiport & Pearson VUE',
    date: 'May 13, 2026',
    credentialId: 'w9BMP-FaGW',
    description:
      'Validates practical skill in relational database design, SQL querying, data manipulation, and database object management.',
    image: '/assets/database_certificate.png',
    width: 1024,
    height: 1024,
    verifyUrl: 'https://verify.certiport.com',
  },
  {
    id: 'html-css',
    title: 'IT Specialist: HTML and CSS',
    issuer: 'Certiport & Pearson VUE',
    date: 'May 18, 2026',
    credentialId: 'hkLc-4wUp',
    description:
      'Validates core proficiency in semantic HTML structure, responsive CSS layout systems, and accessible web styling.',
    image: '/assets/html_css_certificate.png',
    width: 792,
    height: 612,
    verifyUrl: 'https://verify.certiport.com',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'start',
    question: 'What do you need from me to start a website project?',
    answer:
      'A short brief describing your business or goal, who visits the site, any existing copy or photos you have, and two or three websites whose clarity you respect. If you do not have wireframes yet, we scope the structure together first.',
  },
  {
    id: 'fulltime',
    question: 'Are you open to full-time frontend or full-stack roles?',
    answer:
      'Yes. I am available for both freelance website engagements and full-time junior or mid-level frontend and full-stack developer roles, working remotely or based in Davao City.',
  },
  {
    id: 'stack',
    question: 'What stack do you deliver production projects in?',
    answer:
      'For modern web apps and custom sites, I build with React, TypeScript, and Tailwind CSS deployed on Vercel. For relational backends and dashboards, I use Laravel and PostgreSQL. For rapid marketing prototypes, I also build in Figma Sites.',
  },
  {
    id: 'timezone',
    question: 'How do you handle communication across time zones?',
    answer:
      'I work from Davao City (UTC+8) and collaborate cleanly with remote teams through async progress notes, live preview links on Vercel, and scheduled overlap calls when needed.',
  },
  {
    id: 'handoff',
    question: 'How do revisions and deployment handoff work?',
    answer:
      'You review live preview links at each milestone before launch so adjustments happen early. At handoff, you receive clean Git source code, deployment setup on Vercel or your host, and verified responsive checks.',
  },
];
