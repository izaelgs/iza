import type { Locale } from '../i18n/locale';

export type SkillCategory =
  | 'frontend'
  | 'backend'
  | 'devops'
  | 'testing'
  | 'mobile'
  | 'dominios';

export interface Skill {
  name: string;
  icon?: string;
}

const skillCategoriesPt: {
  id: SkillCategory;
  label: string;
  skills: Skill[];
}[] = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: [
      { name: 'React' },
      { name: 'Vue' },
      { name: 'Next.js' },
      { name: 'Nuxt.js' },
      { name: 'Vite' },
      { name: 'Tailwind CSS' },
      { name: 'TypeScript' },
      { name: 'jQuery' },
      { name: 'Electron' },
      { name: 'Bootstrap' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: [
      { name: 'Node.js' },
      { name: 'Nest.js' },
      { name: 'Laravel' },
      { name: 'PHP' },
      { name: 'TypeScript' },
      { name: 'Java' },
      { name: 'Spring' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps',
    skills: [
      { name: 'AWS' },
      { name: 'Docker' },
      { name: 'GitHub Actions' },
      { name: 'Grafana' },
      { name: 'Nginx' },
      { name: 'Ubuntu' },
      { name: 'DigitalOcean' },
      { name: 'Hetzner' },
      { name: 'Google Cloud' },
      { name: 'Coolify' },
      { name: 'CapRover' },
    ],
  },
  {
    id: 'testing',
    label: 'Testes',
    skills: [{ name: 'Jest' }, { name: 'PHPUnit' }],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    skills: [{ name: 'React Native' }],
  },
  {
    id: 'dominios',
    label: 'Integrações',
    skills: [
      { name: 'PIX e gateways' },
      { name: 'TEF e maquininhas' },
      { name: 'APIs bancárias' },
      { name: 'NF-e / NFS-e' },
      { name: 'WhatsApp APIs' },
      { name: 'MCP' },
      { name: 'Agentes de IA' },
    ],
  },
];

const skillCategoriesEn: typeof skillCategoriesPt = [
  {
    id: 'frontend',
    label: 'Frontend',
    skills: skillCategoriesPt[0].skills,
  },
  {
    id: 'backend',
    label: 'Backend',
    skills: skillCategoriesPt[1].skills,
  },
  {
    id: 'devops',
    label: 'DevOps',
    skills: skillCategoriesPt[2].skills,
  },
  {
    id: 'testing',
    label: 'Testing',
    skills: skillCategoriesPt[3].skills,
  },
  {
    id: 'mobile',
    label: 'Mobile',
    skills: skillCategoriesPt[4].skills,
  },
  {
    id: 'dominios',
    label: 'Integrations',
    skills: [
      { name: 'PIX & gateways' },
      { name: 'TEF & card terminals' },
      { name: 'Banking APIs' },
      { name: 'NF-e / NFS-e (Brazil)' },
      { name: 'WhatsApp APIs' },
      { name: 'MCP' },
      { name: 'AI agents' },
    ],
  },
];

export const skillCategories = skillCategoriesPt;

export function getSkillCategories(locale: Locale) {
  return locale === 'en' ? skillCategoriesEn : skillCategoriesPt;
}