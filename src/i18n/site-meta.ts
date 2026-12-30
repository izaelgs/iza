import { site } from '../data/site';
import type { Locale } from './locale';

export interface SiteMeta {
  titleSuffix: string;
  tagline: string;
  description: string;
  keywords: string;
  jobTitle: string;
  billingFooterLine: string;
  billingDisclaimer: string;
}

const meta: Record<Locale, SiteMeta> = {
  pt: {
    titleSuffix: 'Desenvolvedor Full Stack',
    tagline: site.tagline,
    description: site.description,
    keywords:
      'desenvolvedor full stack, nest.js, laravel, vue, react, aws, typescript, pagamentos, fiscal',
    jobTitle: 'Desenvolvedor Full Stack',
    billingFooterLine: site.billing.footerLine,
    billingDisclaimer: site.billing.disclaimer,
  },
  en: {
    titleSuffix: 'Full Stack Developer',
    tagline: 'Full Stack — Vue, React & Nest.js · payments, PIX & tax integrations',
    description:
      'IZAEL GS — Full Stack development with Nest.js, Laravel, Vue, and React. Payment integrations, PIX, card terminals, electronic invoicing (Brazil), and banking APIs.',
    keywords:
      'full stack developer, nest.js, laravel, vue, react, aws, typescript, payments, brazil fintech, integrations',
    jobTitle: 'Full Stack Developer',
    billingFooterLine:
      'Services invoiced by IGS Soluções de Software · CNPJ 55.770.783/0001-84 · Brazilian NFS-e for development work as agreed.',
    billingDisclaimer:
      'How I deliver and invoice my work — not tax or legal advice.',
  },
};

export function getSiteMeta(locale: Locale): SiteMeta {
  return meta[locale];
}