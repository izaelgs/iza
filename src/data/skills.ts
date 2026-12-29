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

export const skillCategories: {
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
      { name: 'Nginx' },
      { name: 'Ubuntu' },
      { name: 'DigitalOcean' },
      { name: 'Google Cloud' },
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
    label: 'Domínios',
    skills: [
      { name: 'Pagamentos' },
      { name: 'Integrações fiscais' },
      { name: 'NF-e / NFS-e' },
      { name: 'Foodtech' },
      { name: 'E-commerce' },
    ],
  },
];