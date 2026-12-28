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

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location?: string;
  details?: string;
  highlights?: string[];
}

/**
 * Central site configuration & profile data.
 * Edit this file to update your personal details, links, stack, and experience.
 */
export const SITE = {
  name: 'Kresnananta',
  fullName: 'Anak Agung Ngurah Agung Kresna Ananta',
  handle: 'Kresnananta',
  role: 'Software, AI & digital hardware engineering',
  location: 'Surabaya, Indonesia (UTC+7)',
  email: 'akresnaananta@gmail.com',
  description:
    'Computer Engineering undergraduate at ITS building production web apps, AI pipelines, and embedded systems, while growing into digital IC and chip design.',
  // Path or URL to your CV/Resume PDF (e.g. '/resume.pdf').
  resumeUrl: '/resume.pdf',
} as const;

export const HERO = {
  headline: 'Software, AI & digital hardware engineering',
  intro:
    "Hi, I'm Anak Agung Ngurah Agung Kresna Ananta, a Computer Engineering undergraduate at ITS (Surabaya, UTC+7). I build production web applications, AI pipelines, and embedded systems, while actively growing into digital IC and chip design. Open to internships, full-time roles, and freelance projects.",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Experience', href: '/#experience' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { id: 'github', label: 'GitHub', handle: '@Kresnananta', href: 'https://github.com/Kresnananta' },
  { id: 'linkedin', label: 'LinkedIn', handle: 'in/akresnanta', href: 'https://linkedin.com/in/akresnanta' },
  { id: 'email', label: 'Email', handle: SITE.email, href: `mailto:${SITE.email}` },
];

export const CAPABILITIES: CapabilityGroup[] = [
  {
    domain: 'Hardware & Embedded',
    items: ['Verilog', 'C / C++', 'ESP32', 'Raspberry Pi', 'LoRa', 'Edge AI (GRU)'],
  },
  {
    domain: 'AI & ML',
    items: ['Python', 'FastAPI', 'LLM agents', 'RAG (LangChain)', 'Computer vision', 'Scikit-learn'],
  },
  {
    domain: 'Web & Data',
    items: [
      'TypeScript',
      'React / Next.js',
      'SvelteKit',
      'Astro',
      'Node.js',
      'PostgreSQL & Supabase',
    ],
  },
  {
    domain: 'Tooling',
    items: ['Git & GitHub', 'Docker', 'Linux', 'REST APIs', 'Tailwind CSS', 'Figma'],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: 'Jun 2026 — Present',
    role: 'Web developer',
    organization: 'FounderHub',
    highlights: [
      'Migrated frontend modules from Laravel to Next.js, delivering 7 responsive web pages (4 dynamic routes) from Figma.',
      'Refactored hardcoded UI into 8 reusable components, standardizing frontend architecture across the platform.',
    ],
  },
  {
    period: 'Jul 2026 — Aug 2026',
    role: 'IT intern',
    organization: 'Bank BPR Lestari',
    highlights: [
      'Engineered and deployed a production AI chatbot backend (FastAPI, LangChain, Supabase Vector) serving active customer support.',
      'Built a RAG indexing pipeline over banking product documentation and structured query analytics in Supabase for customer service trends.',
    ],
  },
  {
    period: 'Aug 2025 — Nov 2025',
    role: 'Assistant practicum — Basic Programming',
    organization: 'ITS, Lab MIOT',
    location: 'Surabaya',
    highlights: [
      'Mentored 20 student groups (100+ students) across 8 practicum sessions in C fundamentals, debugging, and logic tracing.',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2024 — 2028 (Expected)',
    degree: 'Undergraduate in Computer Engineering',
    institution: 'Institut Teknologi Sepuluh Nopember (ITS)',
    location: 'Surabaya',
    details: 'GPA 3.73 / 4.00',
    highlights: [
      'Awards: Honorable Mention PERURI Chip Hackathon (2026), Finalist GEMASTIK XIX IoT (2026).',
      'Coursework: Computer Vision, Internet of Things, Data Structures, Advanced Programming.',
    ],
  },
];
