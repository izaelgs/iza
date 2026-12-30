import type { Locale } from './locale';

export interface UiStrings {
  skipLink: string;
  nav: { href: string; label: string }[];
  navAriaHome: string;
  navAriaMain: string;
  hero: {
    prompt: string;
    cta: string;
  };
  career: {
    eyebrow: string;
    title: string;
    lead: string;
    integrationsHeading: string;
    responsibilitiesTitle: string;
    engagementTitle: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    lead: string;
    tablistAria: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    access: string;
    githubRepoAria: (title: string) => string;
    otherTitle: string;
    deprecated: string;
  };
  footer: {
    contactNavAria: string;
    contactSr: string;
    englishProficiency: string;
    localeSwitchLabel: string;
    localeSwitchTo: string;
  };
}

const pt: UiStrings = {
  skipLink: 'Pular para o conteúdo',
  nav: [
    { href: '#inicio', label: 'Início' },
    { href: '#trajetoria', label: 'Trajetória' },
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#contato', label: 'Contato' },
  ],
  navAriaHome: '— voltar ao início',
  navAriaMain: 'Principal',
  hero: {
    prompt: 'fullstack · integrations',
    cta: 'Fale comigo no WhatsApp',
  },
  career: {
    eyebrow: 'trajectory',
    title: 'Atuação profissional',
    lead:
      'Por acordo de confidencialidade, não cito nomes de clientes ou marcas. O que aparece aqui são tipos de integração e entrega que assumo no dia a dia.',
    integrationsHeading: 'integrations --capabilities',
    responsibilitiesTitle: 'Responsabilidades típicas',
    engagementTitle: 'Modelos de engajamento',
  },
  skills: {
    eyebrow: 'stack',
    title: 'Habilidades',
    lead: 'Visão geral das tecnologias e domínios em que atuo no dia a dia.',
    tablistAria: 'Categorias de habilidades',
  },
  projects: {
    eyebrow: 'repos',
    title: 'Projetos',
    access: 'Acessar →',
    githubRepoAria: (title) => `Repositório ${title} no GitHub`,
    otherTitle: 'Outros projetos',
    deprecated: 'deprecated',
  },
  footer: {
    contactNavAria: 'Redes e contato',
    contactSr: 'Contato',
    englishProficiency:
      'Inglês intermediário (equivalente a B1) — reuniões técnicas, e-mail e documentação no dia a dia.',
    localeSwitchLabel: 'Idioma',
    localeSwitchTo: 'English',
  },
};

const en: UiStrings = {
  skipLink: 'Skip to content',
  nav: [
    { href: '#inicio', label: 'Home' },
    { href: '#trajetoria', label: 'Experience' },
    { href: '#habilidades', label: 'Skills' },
    { href: '#projetos', label: 'Projects' },
    { href: '#contato', label: 'Contact' },
  ],
  navAriaHome: '— back to top',
  navAriaMain: 'Main',
  hero: {
    prompt: 'fullstack · integrations',
    cta: 'Message me on WhatsApp',
  },
  career: {
    eyebrow: 'trajectory',
    title: 'Professional focus',
    lead:
      'Under confidentiality agreements I do not name clients or brands. What you see here are integration patterns and delivery types I handle day to day.',
    integrationsHeading: 'integrations --capabilities',
    responsibilitiesTitle: 'Typical responsibilities',
    engagementTitle: 'Engagement models',
  },
  skills: {
    eyebrow: 'stack',
    title: 'Skills',
    lead: 'Technologies and domains I work with regularly.',
    tablistAria: 'Skill categories',
  },
  projects: {
    eyebrow: 'repos',
    title: 'Projects',
    access: 'Open →',
    githubRepoAria: (title) => `${title} repository on GitHub`,
    otherTitle: 'Other projects',
    deprecated: 'deprecated',
  },
  footer: {
    contactNavAria: 'Links and contact',
    contactSr: 'Contact',
    englishProficiency:
      'Intermediate English (CEFR B1 equivalent) — technical meetings, email, and day-to-day documentation.',
    localeSwitchLabel: 'Language',
    localeSwitchTo: 'Português',
  },
};

export const ui: Record<Locale, UiStrings> = { pt, en };

export function getUi(locale: Locale): UiStrings {
  return ui[locale];
}