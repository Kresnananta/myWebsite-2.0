import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { CAPABILITIES, EDUCATION, EXPERIENCE, HERO, SITE, SOCIAL_LINKS } from '../data/site';
import { withBase } from '../utils/url';

export const GET: APIRoute = async ({ site }) => {
  const origin = site ?? new URL('https://kresnananta.github.io');
  const abs = (path: string) => new URL(withBase(path), origin).toString();

  const projects = (await getCollection('projects', ({ data }) => !data.draft)).sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.order - b.data.order ||
      b.data.year.localeCompare(a.data.year)
  );

  const publicProfiles = SOCIAL_LINKS.filter((link) => link.id !== 'email');

  const lines: string[] = [
    `# ${SITE.fullName} (${SITE.name})`,
    '',
    `> ${HERO.headline} — ${HERO.intro}`,
    '',
    '## Core Pages & Profiles',
    `- [Portfolio Home](${abs('/')})`,
    `- [All Projects (${projects.length})](${abs('/projects/')})`,
    `- [Resume (PDF)](${abs(SITE.resumeUrl)})`,
    `- [Contact Section](${abs('/')}#contact): Direct contact details available on the portfolio page.`,
    ...publicProfiles.map((link) => `- [${link.label}](${link.href})`),
    '',
    '## Education',
    ...EDUCATION.flatMap((edu) => [
      `- **${edu.degree}**, ${edu.institution}${edu.location ? ` (${edu.location})` : ''} — ${edu.period}${edu.details ? ` · ${edu.details}` : ''}`,
      ...(edu.highlights ?? []).map((h) => `  - ${h}`),
    ]),
    '',
    '## Experience',
    ...EXPERIENCE.flatMap((exp) => [
      `- **${exp.role}** at ${exp.organization}${exp.location ? ` (${exp.location})` : ''} — ${exp.period}`,
      ...exp.highlights.map((h) => `  - ${h}`),
    ]),
    '',
    '## Technical Skills',
    ...CAPABILITIES.map((group) => `- **${group.domain}:** ${group.items.join(', ')}`),
    '',
    '## Projects',
    ...projects.map((project) => {
      const url = abs(`/projects/${project.id}/`);
      const metricsStr =
        project.data.metrics && project.data.metrics.length > 0
          ? ` | Metrics: ${project.data.metrics.map((m) => `${m.label}: ${m.value}`).join(', ')}`
          : '';
      return `- [${project.data.title}](${url}) (${project.data.category}, ${project.data.year}${project.data.status ? ` · ${project.data.status}` : ''}): ${project.data.summary} | Stack: ${project.data.stack.join(', ')}${metricsStr}`;
    }),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
