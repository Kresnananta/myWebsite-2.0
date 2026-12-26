export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email';
  label: string;
  handle?: string;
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
  role: 'Full-stack developer & AI engineer',
  location: 'Indonesia (UTC+7)',
  email: 'akresnaananta@gmail.com',
  description:
    'Full-stack developer and AI engineer building production web applications, retrieval pipelines, and developer tools.',
  // Optional: path or URL to your CV/Resume PDF (e.g. '/resume.pdf').
  resumeUrl: '/resume.pdf',
} as const;

export const HERO = {
  headline: 'Full-stack developer & AI engineer',
  intro:
    'I design and build production web applications and practical AI pipelines—typed APIs, fast interfaces, grounded retrieval, and automated evals. Based in Indonesia (UTC+7), available for full-time roles and select freelance work.',
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  // TODO: Replace with your actual GitHub profile URL & handle
  { id: 'github', label: 'GitHub', handle: '@kresnananta', href: 'https://github.com/kresnananta' },
  // TODO: Replace with your actual LinkedIn profile URL & handle
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/kresnananta', href: 'https://linkedin.com/in/kresnananta' },
  { id: 'email', label: 'Email', handle: SITE.email, href: `mailto:${SITE.email}` },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    domain: 'AI & LLM',
    items: [
      'LLM orchestration',
      'Hybrid RAG & search',
      'Structured outputs & evals',
      'Python / FastAPI',
      'Vector databases',
    ],
  },
  {
    domain: 'Full-stack',
    items: [
      'TypeScript',
      'Astro & Svelte',
      'React / Next.js',
      'Node.js',
      'PostgreSQL & SQL',
      'REST & realtime APIs',
    ],
  },
  {
    domain: 'Infrastructure',
    items: [
      'Docker',
      'GitHub Actions CI/CD',
      'Latency profiling',
      'Automated testing',
      'Linux & cloud deployment',
    ],
  },
];

// Sample placeholder timeline — replace entries with your real roles and accomplishments.
export const EXPERIENCE: ExperienceItem[] = [
  {
    period: '2024 — Present',
    role: 'Full-stack & AI engineer',
    organization: 'Independent / Contract',
    location: 'Remote',
    highlights: [
      'Built custom RAG pipelines and evaluation harnesses for internal knowledge retrieval with strict source attribution.',
      'Delivered end-to-end web applications in TypeScript, Svelte, and PostgreSQL from architecture to CI/CD deployment.',
    ],
  },
  {
    period: '2022 — 2024',
    role: 'Full-stack software engineer',
    organization: 'Example Studio (Placeholder)',
    location: 'Remote',
    highlights: [
      'Designed typed REST APIs, background job queues, and low-latency client dashboards for operational workflows.',
      'Reduced p95 page load and query latency through SQL indexing, caching boundaries, and static asset optimization.',
    ],
  },
  {
    period: '2021 — 2022',
    role: 'Software engineer',
    organization: 'Example Tech (Placeholder)',
    location: 'Indonesia',
    highlights: [
      'Implemented reusable frontend component primitives, automated end-to-end checks, and release pipelines.',
      'Collaborated directly with product stakeholders to scope technical requirements into maintainable milestones.',
    ],
  },
];
