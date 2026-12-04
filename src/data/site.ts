export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface CapabilityGroup {
  domain: string;
  items: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  organization: string;
  location?: string;
  highlights: string[];
}

/**
 * Central site configuration & profile data.
 * Edit this file to update your personal details, links, stack, and experience.
 */
export const SITE = {
  name: 'Kresnananta',
  handle: 'kresnananta',
  role: 'Full-Stack Developer & AI Engineer',
  location: 'Indonesia (UTC+7)',
  email: 'akresnaananta@gmail.com',
  availability: 'Open to full-time roles & select freelance contracts',
  description:
    'Full-Stack Developer and AI Engineer building reliable web applications, LLM workflows, and developer tools.',
  // Optional: add a URL to your CV/Resume PDF (e.g. '/resume.pdf'). Leave empty to hide the link.
  resumeUrl: '',
} as const;

export const HERO = {
  headline: 'Full-Stack Developer & AI Engineer.',
  summary:
    'I design and build production web systems and practical AI pipelines—from typed APIs and responsive interfaces to retrieval, evaluation, and deployment.',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Work', href: '/#work' },
  { label: 'Stack', href: '/#stack' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  // TODO: Replace with your actual GitHub profile URL
  { label: 'GitHub', href: 'https://github.com/kresnananta' },
  // TODO: Replace with your actual LinkedIn profile URL
  { label: 'LinkedIn', href: 'https://linkedin.com/in/kresnananta' },
  { label: 'Email', href: `mailto:${SITE.email}` },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    domain: 'AI & LLM Systems',
    items: [
      'LLM Orchestration',
      'Hybrid RAG & Search',
      'Structured Outputs & Evals',
      'Python / FastAPI',
      'Vector Databases',
    ],
  },
  {
    domain: 'Full-Stack Web',
    items: [
      'TypeScript',
      'Astro & Svelte',
      'React / Next.js',
      'Node.js',
      'PostgreSQL & SQL',
      'REST & Realtime APIs',
    ],
  },
  {
    domain: 'Infrastructure & Craft',
    items: [
      'Docker',
      'GitHub Actions CI/CD',
      'Performance & Latency Profiling',
      'Automated Testing',
      'Linux & Cloud Deployment',
    ],
  },
];

// Sample placeholder timeline — replace entries with your real roles and accomplishments.
export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Full-Stack & AI Engineer',
    organization: 'Independent / Contract',
    location: 'Remote',
    highlights: [
      'Built custom RAG pipelines and evaluation harnesses for internal knowledge retrieval with strict source attribution.',
      'Delivered end-to-end web applications in TypeScript, Svelte, and PostgreSQL from architecture to CI/CD deployment.',
    ],
  },
  {
    period: '2022 — 2024',
    role: 'Full-Stack Software Engineer',
    organization: 'Example Studio (Placeholder)',
    location: 'Remote',
    highlights: [
      'Designed typed REST APIs, background job queues, and low-latency client dashboards for operational workflows.',
      'Reduced p95 page load and query latency through SQL indexing, caching boundaries, and static asset optimization.',
    ],
  },
  {
    period: '2021 — 2022',
    role: 'Software Engineer',
    organization: 'Example Tech (Placeholder)',
    location: 'Indonesia',
    highlights: [
      'Implemented reusable frontend component primitives, automated end-to-end checks, and release pipelines.',
      'Collaborated directly with product stakeholders to scope technical requirements into maintainable milestones.',
    ],
  },
];
